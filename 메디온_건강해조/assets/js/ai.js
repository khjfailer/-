// 연결 주소는 config.js에서 관리합니다.
const AI_URL = window.MEDION_CONFIG.aiUrl;
const aiStatus = document.querySelector("#aiStatus");
function addQuestionGuidance(answer) {
  const compact = answer.replace(/\s/g, "");
  const unavailable = /등록된자료(?:에서|에서는)(?:확인할수없|확인되지않|답을찾지못)/.test(compact);
  const hasGuidance = /다시.*(?:질문|물어|시도)|질문.*(?:바꿔|구체)/.test(compact);
  if (!unavailable || hasGuidance) return answer;
  return answer.trim() + "\n질환 이름을 함께 적거나 궁금한 내용을 조금 더 구체적으로 바꿔 다시 질문해 주세요. 예를 들어 ‘고혈압 증상’이나 ‘당뇨병 관리 방법’처럼 물어보실 수 있습니다.";
}
document.querySelector("#remoteConsent").addEventListener("change", event => {
  aiStatus.textContent = event.target.checked
    ? "답변 방식 · 외부 AI 사용. 응급·약물 질문은 등록된 안전 안내를 제공합니다."
    : "답변 방식 · 등록된 자료 검색. 외부 AI를 사용하려면 위 항목을 체크하세요.";
});
function connectionErrorText(error) {
  if (error.name === "AbortError") return "AI 응답 시간이 초과됐습니다. 잠시 후 다시 시도해 주세요.";
  if (error.code === "html") return "AI 서버에서 로그인 화면이나 웹페이지가 반환됐습니다. Apps Script 배포 주소와 접근 권한을 확인해야 합니다.";
  if (error.code === "server") return "AI 서버 오류가 반환됐습니다. API 키·모델 권한·사용 한도 또는 서버 설정을 확인해야 합니다.";
  if (error.code === "response") return "AI 서버 응답 형식을 읽지 못했습니다.";
  if (error.code === "http") return "AI 서버 요청이 실패했습니다 (HTTP " + error.status + ").";
  return "AI 서버에 연결하지 못했습니다. 네트워크·배포 접근 권한·브라우저의 교차 출처 요청을 확인해야 합니다.";
}
async function askQuestion(raw) {
  const question = raw.trim();
  if (!question) return;
  const smallTalk = smallTalkResponse(question);
  if (smallTalk) {
    message("me", question);
    message("bot", smallTalk);
    aiStatus.textContent = "이번 답변 · 메디온의 기본 인사.";
    return;
  }
  const update = updateConditions(question);
  if (update.changed) {
    message("me", question);
    message("bot", "나의 건강정보를 반영했어요. 현재 등록된 질환은 " + ([...myConditions].join(", ") || "없음") + "입니다.");
    if (!/관리|증상|주의|위험|방법|어떻게|무엇|뭐|가슴|호흡|마비|어눌|의식|쓰러|통증|어지|숨/.test(question)) return;
  }
  const consent = document.querySelector("#remoteConsent");
  const lowBloodSugarQuestion = /저혈당/.test(normalizeSearch(question));
  if (lowBloodSugarQuestion || !question || !consent.checked ||
      /가슴|숨|호흡곤란|마비|어눌|의식|쓰러|경련|복용|용량|처방|약을|약은|인슐린/.test(question)) {
    aiStatus.textContent = lowBloodSugarQuestion
      ? "이번 답변 · 저혈당의 증상·대처는 출처를 확인한 등록 자료로 안내합니다."
      : consent.checked
      ? "이번 답변 · 응급·약물 관련 표현이 있어 등록된 안전 안내와 자료를 사용합니다."
      : "이번 답변 · 등록된 자료 검색 (외부 AI 동의 꺼짐).";
    askLocal(question, update.changed); return;
  }
  if (!update.changed) message("me", question);
  const waiting = element("div", "");
  waiting.className = "msg bot ai-loading";
  waiting.setAttribute("role", "status");
  const spinner = element("span", "");
  spinner.className = "loading-spinner";
  spinner.setAttribute("aria-hidden", "true");
  const loadingLabel = element("span", "AI 답변을 작성하고 있습니다.");
  loadingLabel.className = "sr-only";
  waiting.append(spinner, loadingLabel);
  chat.append(waiting);
  chat.scrollTop = chat.scrollHeight;
  aiStatus.textContent = "외부 AI에 답변을 요청하고 있습니다.";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const conditions = [...myConditions];
    const response = await fetch(AI_URL, {
      method: "POST", body: JSON.stringify({ question, material: diseases.filter(d => mentionedDiseases(question).includes(d) || conditions.includes(d.name) || d.name === (/당뇨|저혈당|혈당/.test(question) ? "당뇨병" : /혈압/.test(question) ? "고혈압" : "")), conditions }),
      signal: controller.signal
    });
    if (!response.ok) throw Object.assign(new Error("HTTP 오류"), { code: "http", status: response.status });
    const rawResponse = await response.text();
    if (/^\s*</.test(rawResponse)) throw Object.assign(new Error("HTML 응답"), { code: "html" });
    let result;
    try { result = JSON.parse(rawResponse); }
    catch { throw Object.assign(new Error("JSON 오류"), { code: "response" }); }
    if (result.error) throw Object.assign(new Error("서버 오류"), { code: "server" });
    if (typeof result.answer !== "string" || !result.answer.trim()) throw Object.assign(new Error("응답 오류"), { code: "response" });
    aiStatus.textContent = "이번 답변 · 외부 AI 연결 성공.";
    message("bot", addQuestionGuidance(result.answer), diseases.filter(d => Array.isArray(result.names) && result.names.includes(d.name)).flatMap(d => d.sources));
  } catch (error) {
    const explanation = connectionErrorText(error);
    aiStatus.textContent = explanation;
    message("bot", explanation + "\n등록된 자료에서 대신 검색합니다.");
    // 이미 표시한 질문이 중복되지 않도록 로컬 답변만 실행합니다.
    askLocal(question, true);
  } finally { clearTimeout(timer); waiting.remove(); }
}
