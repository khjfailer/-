// ===== 1. 탭 전환: 누른 화면만 보여주기 =====
document.querySelectorAll("nav button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("nav button").forEach(b => b.classList.toggle("active", b === button));
    document.getElementById("info").hidden = button.dataset.page !== "info";
    document.getElementById("ask").hidden = button.dataset.page !== "ask";
  });
});

// ===== 2. 질문을 보고 답 고르기 (규칙형) =====
function findAnswer(question) {
  const q = question.replace(/\s/g, ""); // 띄어쓰기 제거

  // (1) 위험 신호가 가장 먼저
  if (/마비|어눌|의식|쓰러|경련|가슴.*(아파|아프|통증|답답)|숨.*(차|못|안쉬)|호흡곤란/.test(q)) {
    return { text: "응급 상황일 수 있습니다. 지금 바로 119에 연락하세요.", urgent: true };
  }
  // (2) 약이나 개인 치료 질문은 답하지 않음
  if (/약|복용|용량|인슐린|처방/.test(q)) {
    return { text: "약과 개인별 치료는 안내할 수 없습니다. 의사나 약사와 상담해 주세요." };
  }
  // (3) 어떤 질환인지 찾기
  let name = null;
  if (q.includes("고혈압")) name = "고혈압";
  if (q.includes("당뇨") || q.includes("저혈당")) name = "당뇨병";
  const disease = diseases.find(d => d.name === name);

  // (4) 무엇을 묻는지 찾기
  let key = null;
  if (/저혈당|주의|위험|응급/.test(q)) key = "warnings";
  else if (q.includes("증상")) key = "symptoms";
  else if (/관리|간호|생활|예방|식사|음식|운동/.test(q)) key = "care";
  else if (/뭐야|무엇|정의|란\??$/.test(q)) key = "definition";

  // (5) 근거가 없으면 추측하지 않기
  if (!disease || !key) {
    return { text: "등록된 자료에서 답을 찾지 못했습니다. '고혈압 증상', '당뇨병 관리'처럼 질문해 주세요." };
  }
  const text = key === "definition" ? disease.definition : "· " + disease[key].join("\n· ");
  return { text: text, sources: disease.sources };
}

// ===== 3. 말풍선 그리기 =====
const chat = document.getElementById("chat");
const questionInput = document.getElementById("question");

function addMessage(kind, text, sources = []) {
  const box = document.createElement("div");
  box.className = "msg " + kind;
  box.textContent = text; // 입력한 글을 글자 그대로만 표시 (안전)
  sources.forEach(s => {
    const a = document.createElement("a");
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "출처: " + s.title;
    box.appendChild(a);
  });
  chat.appendChild(box);
  box.scrollIntoView({ block: "nearest" });
}

function ask(question) {
  if (!question.trim()) return;
  addMessage("me", question);
  const answer = findAnswer(question);
  addMessage(answer.urgent ? "bot urgent" : "bot", answer.text, answer.sources);
}

document.getElementById("askForm").addEventListener("submit", event => {
  event.preventDefault(); // 화면이 새로고침되지 않게 함
  ask(questionInput.value);
  questionInput.value = "";
});

document.querySelectorAll("#examples button").forEach(button => {
  button.addEventListener("click", () => ask(button.textContent));
});
