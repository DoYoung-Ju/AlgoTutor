cmake_minimum_required(VERSION 3.15)
project(algotutor_server)

# 💡 에러 해결의 핵심! C++17 표준 강제 적용
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

include(FetchContent)

# [ASIO 강제 다운로드 (파이썬 우회)]
FetchContent_Declare(
  asio
  GIT_REPOSITORY https://github.com/chriskohlhoff/asio.git
  GIT_TAG asio-1-30-2
)
FetchContent_MakeAvailable(asio)
set(ASIO_INCLUDE_DIR "${asio_SOURCE_DIR}/asio/include" CACHE PATH "ASIO Include Directory" FORCE)

# [Crow 프레임워크]
set(CROW_BUILD_EXAMPLES OFF CACHE BOOL "Disable examples" FORCE)
set(CROW_BUILD_TESTS OFF CACHE BOOL "Disable tests" FORCE)
FetchContent_Declare(
  crow
  GIT_REPOSITORY https://github.com/CrowCpp/Crow.git
  GIT_TAG v1.2.1
)
FetchContent_MakeAvailable(crow)

# [CPR 통신 라이브러리 (Gemini 연동용)]
FetchContent_Declare(
  cpr
  GIT_REPOSITORY https://github.com/libcpr/cpr.git
  GIT_TAG 1.10.5
)
FetchContent_MakeAvailable(cpr)

# [JSON 파서 라이브러리 (Gemini 연동용)]
FetchContent_Declare(
  nlohmann_json
  GIT_REPOSITORY https://github.com/nlohmann/json.git
  GIT_TAG v3.11.3
)
FetchContent_MakeAvailable(nlohmann_json)

# 윈도우 터미널 한글 깨짐 방지
if(MSVC)
    add_compile_options(/utf-8)
endif()

add_executable(algotutor_server main.cpp)
target_link_libraries(algotutor_server PRIVATE Crow::Crow cpr::cpr nlohmann_json::nlohmann_json)
target_include_directories(algotutor_server PRIVATE ${ASIO_INCLUDE_DIR})