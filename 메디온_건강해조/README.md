# 메디온 · MEDION

건강정보를 검색하고 질문하며 진료 설명을 정리하는 웹사이트입니다. HTML, CSS, JavaScript로 구성되어 별도 빌드나 패키지 설치 없이 실행할 수 있습니다.

## 주요 기능

- 117개 질환·건강정보의 이름·일상 명칭·증상 검색
- 정의·증상·생활 관리·주의사항과 출처 확인
- 예시 질문 즉시 답변과 선택 동의 기반 외부 AI 연결
- 대화로 건강정보 등록·삭제, 일부 오타와 초성 인사 인식
- 진료 기록 작성·수정·삭제·상단 고정·순서 변경
- 단어 기준 핵심 분류와 지원 브라우저의 음성 입력
- 모바일 화면과 움직임 줄이기 설정 지원

## 실행

저장소를 내려받고 index.html을 브라우저에서 여세요. 폴더 구조를 유지하세요.
음성 입력과 외부 AI 연결은 브라우저 지원·권한·네트워크·서버 설정에 영향을 받습니다.

## 파일 구성

```text
medion-github/
├── index.html
├── assets/
│   ├── css/style.css
│   └── js/
│       ├── config.js
│       ├── app.js
│       ├── ai.js
│       ├── record.js
│       ├── summary.js
│       ├── voice.js
│       └── data/
│           ├── data.js
│           ├── additional-data.js
│           ├── common-data.js
│           ├── cold-data.js
│           └── clinical-data.js
├── server/Code.gs
├── docs/
│   ├── deployment.md
│   └── presentation.md
├── .gitignore
├── .gitattributes
└── .nojekyll
```

## GitHub 업로드

ZIP을 받았다면 먼저 압축을 푸세요. ZIP 파일 자체를 올리면 웹사이트로 실행되지 않습니다.

1. GitHub에서 저장소를 만들거나 기존 저장소를 여세요.
2. Add file → Upload files에서 이 폴더의 **내용물**을 올리세요.
3. 저장소 최상위에 index.html과 assets 폴더가 있는지 확인하고 커밋하세요.
4. 웹사이트 공개는 [배포 안내](docs/deployment.md)에 따라 GitHub Pages를 설정하세요.

## 수정 위치

| 변경할 내용 | 파일 |
|---|---|
| 화면 문구·구조 | index.html |
| 색상·반응형·애니메이션 | assets/css/style.css |
| 질환 정보 | assets/js/data 폴더 |
| 검색·기본 질문·건강정보 등록 | assets/js/app.js |
| AI 서버 주소 | assets/js/config.js |
| AI 요청·로딩·오류 처리 | assets/js/ai.js |
| 진료 기록과 순서 | assets/js/record.js |
| 기록의 단어 기준 분류 | assets/js/summary.js |
| 음성 입력 | assets/js/voice.js |
| Google Apps Script 서버 | server/Code.gs |

## 데이터와 연결

나의 건강정보는 현재 페이지에서만 유지되며 새로고침하면 초기화됩니다.
진료 기록·고정 상태·순서는 같은 브라우저의 localStorage에 저장됩니다. 파일 경로나 웹사이트 주소가 바뀌면 예전 기록이 자동으로 옮겨지지 않을 수 있습니다.
사용자가 작성한 브라우저 기록은 이 저장소에 포함되지 않습니다.

외부 AI 동의를 켜면 질문·등록 질환·관련 자료가 기존 Google Apps Script 서버로 전송됩니다.
config.js에는 기존 공개 배포 주소를 유지했습니다. Gemini API 키는 Apps Script의 스크립트 속성에서 관리하며 브라우저 코드에 넣지 마세요.
GitHub Pages는 프런트엔드를 게시합니다. server/Code.gs를 저장소에 올리는 것만으로 Google 서버가 갱신되지는 않습니다.

질환 정보는 건강 교육을 위한 참고 자료이며 진단이나 치료를 대신하지 않습니다. 출처는 각 질환 항목에 연결되어 있습니다.
시연은 가상의 기록으로 진행하세요.

발표할 때는 [대사와 클릭 순서가 포함된 대본](docs/presentation.md)을 참고하세요.
