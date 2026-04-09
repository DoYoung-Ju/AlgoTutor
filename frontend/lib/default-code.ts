/** 초기 에디터에 넣을 샘플 코드 (줄 번호는 백엔드 Mock 하이라이트 21~26행과 맞춤) */
export const INITIAL_SAMPLE_CODE = `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    
    for(int i = 0; i < n; i++) {
        cin >> arr[i];
    }
    
    // 문제가 되는 이중 루프 (O(N^2))
    int result = 0;
    for(int i = 0; i < n; i++) {
        for(int j = i + 1; j < n; j++) {
            if(arr[i] < arr[j]) {
                result++;
            }
        }
    }
    
    cout << result << endl;
    return 0;
}`
