#include "crow.h"
#include "crow/middlewares/cors.h"

#include <cpr/cpr.h>
#include <nlohmann/json.hpp>

#include <algorithm>
#include <array>
#include <cstdlib>
#include <stdexcept>
#include <string>
#include <vector>

using nlohmann::json;

namespace {

constexpr char kSchemaVersion[] = "1.0";
constexpr char kGeminiEndpoint[] =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

const std::array<std::string, 5> kRequiredSkills = {
    "시간 복잡도", "공간 복잡도", "클린 코드", "논리력", "자료구조"};
const std::array<std::string, 4> kAllowedMessageTypes = {
    "analysis", "warning", "hint", "encouragement"};

crow::response make_json_response(int code, const json& payload)
{
    crow::response res(code, payload.dump());
    res.add_header("Content-Type", "application/json; charset=utf-8");
    return res;
}

crow::response make_error(int code, const std::string& error_code, const std::string& message)
{
    return make_json_response(code, json{{"error", error_code}, {"message", message}});
}

std::string trim(const std::string& s)
{
    const auto start = s.find_first_not_of(" \t\r\n");
    if (start == std::string::npos)
    {
        return "";
    }
    const auto end = s.find_last_not_of(" \t\r\n");
    return s.substr(start, end - start + 1);
}

std::string unwrap_markdown_json(std::string text)
{
    text = trim(text);
    if (text.rfind("```", 0) != 0)
    {
        return text;
    }
    const auto first_newline = text.find('\n');
    if (first_newline == std::string::npos)
    {
        return text;
    }
    const auto fence_end = text.rfind("```");
    if (fence_end == std::string::npos || fence_end <= first_newline)
    {
        return text;
    }
    return trim(text.substr(first_newline + 1, fence_end - first_newline - 1));
}

bool is_allowed_message_type(const std::string& type)
{
    return std::find(kAllowedMessageTypes.begin(), kAllowedMessageTypes.end(), type) !=
           kAllowedMessageTypes.end();
}

json normalize_analyze_schema(json raw, const std::string& original_code)
{
    raw["schemaVersion"] = kSchemaVersion;

    if (!raw.contains("skills") || !raw["skills"].is_array())
    {
        throw std::runtime_error("missing skills array");
    }
    if (raw["skills"].size() != 5)
    {
        throw std::runtime_error("skills must contain exactly 5 items");
    }

    for (std::size_t i = 0; i < raw["skills"].size(); ++i)
    {
        auto& item = raw["skills"][i];
        if (!item.is_object())
        {
            throw std::runtime_error("skills item must be object");
        }

        if (!item.contains("skill") || !item["skill"].is_string())
        {
            item["skill"] = kRequiredSkills[i];
        }
        if (!item.contains("value") || !item["value"].is_number_integer())
        {
            throw std::runtime_error("skills.value must be integer");
        }

        int value = item["value"].get<int>();
        value = std::max(0, std::min(100, value));
        item["value"] = value;
        item["fullMark"] = 100;
    }

    if (!raw.contains("feedback") || !raw["feedback"].is_object())
    {
        throw std::runtime_error("missing feedback object");
    }
    auto& feedback = raw["feedback"];

    if (!feedback.contains("messages") || !feedback["messages"].is_array() || feedback["messages"].empty())
    {
        throw std::runtime_error("feedback.messages must be non-empty array");
    }
    for (auto& msg : feedback["messages"])
    {
        if (!msg.is_object())
        {
            throw std::runtime_error("feedback message must be object");
        }
        if (!msg.contains("type") || !msg["type"].is_string())
        {
            throw std::runtime_error("feedback message.type missing");
        }
        if (!msg.contains("content") || !msg["content"].is_string())
        {
            throw std::runtime_error("feedback message.content missing");
        }
        const std::string type = msg["type"].get<std::string>();
        if (!is_allowed_message_type(type))
        {
            msg["type"] = "analysis";
        }
        if (!msg.contains("highlight") || !msg["highlight"].is_boolean())
        {
            msg["highlight"] = false;
        }
    }

    // 정답 코드처럼 이슈가 없을 수 있으므로 codeIssue는 optional 처리.
    if (!feedback.contains("codeIssue") || feedback["codeIssue"].is_null())
    {
        feedback["codeIssue"] = nullptr;
        return raw;
    }
    if (!feedback["codeIssue"].is_object())
    {
        feedback["codeIssue"] = nullptr;
        return raw;
    }

    auto& code_issue = feedback["codeIssue"];
    if (!code_issue.contains("startLine") || !code_issue["startLine"].is_number_integer() ||
        !code_issue.contains("endLine") || !code_issue["endLine"].is_number_integer() ||
        !code_issue.contains("message") || !code_issue["message"].is_string())
    {
        feedback["codeIssue"] = nullptr;
        return raw;
    }

    int start_line = std::max(1, code_issue["startLine"].get<int>());
    int end_line = std::max(start_line, code_issue["endLine"].get<int>());
    code_issue["startLine"] = start_line;
    code_issue["endLine"] = end_line;

    if (!code_issue.contains("snippetLines") || !code_issue["snippetLines"].is_array())
    {
        std::vector<std::string> lines;
        std::string current;
        for (char c : original_code)
        {
            if (c == '\n')
            {
                lines.push_back(current);
                current.clear();
            }
            else
            {
                current.push_back(c);
            }
        }
        lines.push_back(current);

        json snippet = json::array();
        for (int n = start_line; n <= end_line; ++n)
        {
            if (n - 1 >= 0 && static_cast<std::size_t>(n - 1) < lines.size())
            {
                snippet.push_back(lines[static_cast<std::size_t>(n - 1)]);
            }
            else
            {
                snippet.push_back("");
            }
        }
        code_issue["snippetLines"] = snippet;
    }

    return raw;
}

json call_gemini_analyze(const json& analyze_request, const std::string& api_key)
{
    const std::string problem_number =
        analyze_request.value("problemNumber", "");
    const std::string language = analyze_request.value("language", "cpp");
    const std::string code = analyze_request.value("code", "");

    const std::string system_prompt =
        "너는 포기하지 않게 돕는 다정한 C++ 알고리즘 튜터야.\n"
        "반드시 JSON만 출력하고, 마크다운/설명문을 절대 추가하지 마.\n"
        "반드시 아래 스키마를 따르기:\n"
        "{\n"
        "  \"schemaVersion\": \"1.0\",\n"
        "  \"skills\": [\n"
        "    {\"skill\":\"시간 복잡도\",\"value\":0~100,\"fullMark\":100},\n"
        "    {\"skill\":\"공간 복잡도\",\"value\":0~100,\"fullMark\":100},\n"
        "    {\"skill\":\"클린 코드\",\"value\":0~100,\"fullMark\":100},\n"
        "    {\"skill\":\"논리력\",\"value\":0~100,\"fullMark\":100},\n"
        "    {\"skill\":\"자료구조\",\"value\":0~100,\"fullMark\":100}\n"
        "  ],\n"
        "  \"feedback\": {\n"
        "    \"messages\": [\n"
        "      {\"type\":\"analysis|warning|hint|encouragement\",\"content\":\"string\",\"highlight\":true|false}\n"
        "    ],\n"
        "    \"codeIssue\": {\n"
        "      \"startLine\": integer,\n"
        "      \"endLine\": integer,\n"
        "      \"message\": \"string\",\n"
        "      \"snippetLines\": [\"string\", \"...\"]\n"
        "    }\n"
        "  }\n"
        "}\n"
        "규칙:\n"
        "- skills는 정확히 5개, value는 정수 0~100.\n"
        "- codeIssue 줄 번호는 입력 code의 1-based 줄 번호를 사용.\n"
        "- 사용자의 코드가 정답이거나 논리적인 오류가 없다면, 절대로 codeIssue 필드를 생성하지 말고 비워두거나 생략할 것.\n"
        "- codeIssue는 오직 코드에 틀린 부분, 시간 초과 원인, 또는 수정이 필요한 명확한 오류가 있을 때만 사용할 것.\n"
        "- 정답에 대한 칭찬이나 로직 설명은 반드시 messages 배열 안에만 담을 것.\n"
        "- messages는 한국어로 다정하고 포기하지 않게 돕는 톤으로 작성.";

    const std::string user_prompt =
        "아래 코드를 분석해 JSON만 반환해.\n"
        "problemNumber: " +
        problem_number + "\n" +
        "language: " + language + "\n" +
        "code:\n" + code;

    json gemini_request = {
        {"system_instruction", {{"parts", json::array({{{"text", system_prompt}}})}}},
        {"contents", json::array({{{"role", "user"}, {"parts", json::array({{{"text", user_prompt}}})}}})},
        {"generationConfig",
         {{"temperature", 0.2}, {"response_mime_type", "application/json"}}}};

    const cpr::Url url{std::string(kGeminiEndpoint) + "?key=" + api_key};
    const cpr::Response resp = cpr::Post(
        url,
        cpr::Header{{"Content-Type", "application/json"}},
        cpr::Body{gemini_request.dump()},
        cpr::Timeout{30000});

    if (resp.error.code != cpr::ErrorCode::OK)
    {
        throw std::runtime_error("gemini request failed: " + resp.error.message);
    }
    if (resp.status_code < 200 || resp.status_code >= 300)
    {
        throw std::runtime_error("gemini bad status: " + std::to_string(resp.status_code) + " body: " + resp.text);
    }

    const json upstream = json::parse(resp.text);
    const auto text_ptr = upstream
                              .at("candidates")
                              .at(0)
                              .at("content")
                              .at("parts")
                              .at(0)
                              .at("text")
                              .get_ptr<const std::string*>();
    if (text_ptr == nullptr)
    {
        throw std::runtime_error("gemini response missing text");
    }

    const std::string clean = unwrap_markdown_json(*text_ptr);
    const json raw_analyze = json::parse(clean);
    return normalize_analyze_schema(raw_analyze, code);
}

} // namespace

int main()
{
    crow::App<crow::CORSHandler> app;

    auto& cors = app.get_middleware<crow::CORSHandler>();
    cors.global()
        .origin("*")
        .methods(crow::HTTPMethod::Get, crow::HTTPMethod::Post, crow::HTTPMethod::Options)
        .headers("Content-Type");

    CROW_ROUTE(app, "/health")
        .methods(crow::HTTPMethod::Get)([]() {
            crow::response res(200, R"({"status":"ok"})");
            res.add_header("Content-Type", "application/json; charset=utf-8");
            return res;
        });

    CROW_ROUTE(app, "/api/analyze")
        .methods(crow::HTTPMethod::Post, crow::HTTPMethod::Options)(
            [](crow::request const& req) {
                if (req.method == crow::HTTPMethod::Options)
                {
                    crow::response res(204);
                    return res;
                }

                try
                {
                    const auto* api_key_raw = std::getenv("GEMINI_API_KEY");
                    if (api_key_raw == nullptr || std::string(api_key_raw).empty())
                    {
                        return make_error(500, "missing_api_key",
                                          "GEMINI_API_KEY environment variable is not set");
                    }

                    json req_json;
                    try
                    {
                        req_json = json::parse(req.body);
                    }
                    catch (const std::exception&)
                    {
                        return make_error(400, "invalid_request", "request body must be valid JSON");
                    }

                    if (!req_json.contains("code") || !req_json["code"].is_string() ||
                        req_json["code"].get<std::string>().empty())
                    {
                        return make_error(400, "invalid_request", "code must be non-empty string");
                    }

                    if (!req_json.contains("problemNumber") || !req_json["problemNumber"].is_string())
                    {
                        return make_error(400, "invalid_request", "problemNumber must be string");
                    }

                    json result = call_gemini_analyze(req_json, api_key_raw);
                    return make_json_response(200, result);
                }
                catch (const std::exception& e)
                {
                    return make_error(500, "upstream_error", e.what());
                }
            });

    app.port(18080).multithreaded().run();

    return 0;
}
