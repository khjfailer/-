// Google Apps Script에 붙여 넣는 코드 (작은 서버 역할)
// API 키는 코드에 쓰지 않고 "스크립트 속성"의 GEMINI_API_KEY에 저장합니다.
const MODEL = "gemini-3.5-flash-lite";

function doPost(e) {
  try {
    const input = JSON.parse(e.postData.contents);
    const question = String(input.question).slice(0, 300);
    const material = JSON.stringify(input.material).slice(0, 8000);
    const allowedNames = new Set((Array.isArray(input.material) ? input.material : []).map(d => d.name));
    const conditions = (Array.isArray(input.conditions) ? input.conditions : []).filter(c => typeof c === "string" && allowedNames.has(c)).slice(0, 20);
    const key = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY");

    
const rule = `
너는 메디온의 건강정보 교육 도우미다.

[답변 작성 규칙]
1. 답변은 반드시 결론부터 시작한다.
2. 전체 답변은 3~4문장 또는 짧은 항목 3개 이내로 작성한다.
3. 사용자가 "~해도 돼?"라고 질문하면 가능한 한 명확하게 답한다.
4. 답변은 "권장합니다", "줄이는 것이 좋습니다", "피하는 것이 좋습니다"처럼 행동 방향이 드러나게 작성한다.
5. 등록된 자료에 있는 정보만 근거로 사용한다.
6. 자료에 근거가 없는 내용은 추측하지 말고 "등록된 자료에서는 확인할 수 없습니다. 질환 이름을 함께 적거나 궁금한 내용을 조금 더 구체적으로 바꿔 다시 질문해 주세요."라고 안내한다.
7. 사용자의 등록 질환을 고려하되 개인별 진단이나 치료 지시는 하지 않는다.
8. 음식은 무조건 먹어도 된다거나 절대 먹으면 안 된다고 단정하지 않는다.
9. 술과 담배는 일반적인 건강정보에 근거해 명확하게 설명한다.
10. 약물 복용이나 용량을 지시하지 않는다.
11. 쉬운 한국어를 사용하고 불필요한 반복과 긴 설명을 피한다. 이모티콘과 이모지는 사용하지 않는다.
12. 응급 상황이 의심되면 즉시 의료기관에 도움을 요청하도록 안내한다.

[출력 형식]
반드시 다음 JSON 형식으로만 답한다.
{
  "answer": "짧고 명확한 답변",
  "names": ["참고한 질환 이름"]
}
`;


    const response = UrlFetchApp.fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent",
      {
        method: "post",
        contentType: "application/json",
        headers: { "x-goog-api-key": key },
        payload: JSON.stringify({
          systemInstruction: { parts: [{ text: rule }] },
          contents: [{ parts: [{ text: "자료: " + material + "\n사용자가 등록한 질환: " + (conditions.join(", ") || "없음") + "\n질문: " + question }] }],
          generationConfig: { responseMimeType: "application/json" }
        }),
        muteHttpExceptions: true
      }
    );
    if (response.getResponseCode() !== 200) {
      console.log(response.getContentText());
      return send({ error: "AI 오류 " + response.getResponseCode() });
    }
    const data = JSON.parse(response.getContentText());
    return send(JSON.parse(data.candidates[0].content.parts[0].text));
  } catch (error) {
    console.log(error);
    return send({ error: String(error) });
  }
}

function send(object) {
  return ContentService.createTextOutput(JSON.stringify(object))
    .setMimeType(ContentService.MimeType.JSON);
}

// 처음 한 번 실행해서 권한 허용과 연결을 확인하는 함수
function test() {
  const fake = { postData: { contents: JSON.stringify({
    question: "고혈압은 어떻게 관리해?",
    material: [{ name: "고혈압", care: ["음식을 싱겁게 먹기"] }]
  }) } };
  console.log(doPost(fake).getContent());
}
