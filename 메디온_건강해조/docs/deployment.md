# 메디온 실행과 배포

## GitHub Pages

저장소 최상위에 index.html과 assets 폴더를 배치하세요.

1. 저장소의 Settings → Pages를 여세요.
2. Build and deployment의 Source에서 Deploy from a branch를 선택하세요.
3. 업로드한 브랜치와 /(root)를 선택하고 Save를 누르세요.
4. 배포가 완료되면 Pages 화면의 Visit site로 확인하세요.

이 프로젝트는 빌드가 필요 없는 정적 사이트이며 .nojekyll을 포함합니다.
배포 설정은 [GitHub 공식 문서](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)를 참고하세요.

## AI 서버

기존 연결을 사용할 경우 assets/js/config.js의 주소를 그대로 유지하세요.
서버 코드를 변경하려면 Google Apps Script에서 따로 적용해야 합니다.

1. 사용할 Apps Script 프로젝트의 Code.gs에 server/Code.gs 내용을 반영하세요.
2. 프로젝트 설정의 스크립트 속성에 GEMINI_API_KEY를 설정하세요.
3. 서버에서 test 함수를 실행해 모델 호출을 확인하세요.
4. 웹 앱 배포 설정과 접근 권한을 확인하고 새 버전으로 배포하세요.
5. 배포 URL이 달라졌다면 config.js의 aiUrl을 갱신하세요.

배포 주소와 API 키는 역할이 다릅니다. URL은 브라우저에서 보이며 키는 서버의 스크립트 속성에만 보관하세요.
현재 패키지는 기존 연결 주소를 유지하지만 새 서버 배포나 키 설정을 수행하지 않았습니다.

설정 방법은 [Apps Script 웹 앱 공식 안내](https://developers.google.com/apps-script/guides/web)를 참고하세요.

## 게시 후 확인

- 홈과 모든 메뉴가 열리는지 확인하세요.
- 감기·장염·다래끼·저혈당을 검색하세요.
- 세 예시 질문이 바로 답하는지 확인하세요.
- 가상 기록을 저장하고 고정·순서 변경 후 새로고침해 확인하세요.
- 외부 AI는 동의 항목을 켜고 개인정보 없는 질문으로 확인하세요.
- 음성 입력은 지원 브라우저에서 상대방 동의와 마이크 권한을 확인해 사용하세요.
