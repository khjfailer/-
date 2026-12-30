const searchInput = document.querySelector("#search");
const categoryBox = document.querySelector("#categories");
const list = document.querySelector("#list");
const detail = document.querySelector("#detail");
let selectedCategory = "전체";
let selectedName = "";
function navigate(page) {
  document.querySelectorAll(".page").forEach(p => p.hidden = p.id !== page);
  document.querySelectorAll("nav button").forEach(b => {
    b.classList.toggle("active", b.dataset.page === page);
    if (b.dataset.page === page) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
}
document.querySelectorAll("nav button, [data-go]").forEach(b =>
  b.addEventListener("click", () => navigate(b.dataset.page || b.dataset.go)));
function element(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}
function bullet(items) {
  const ul = document.createElement("ul");
  items.forEach(item => ul.append(element("li", item)));
  return ul;
}
function sourcesInto(container, sources) {
  sources.forEach(s => {
    const a = element("a", s.title);
    a.href = s.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    const li = document.createElement("li"); li.append(a); container.append(li);
  });
}
function normalizeSearch(text) {
  return String(text).normalize("NFKC").toLowerCase().replace(/[\s·()（）-]/g, "");
}
function diseaseLabel(d) {
  const displayNames = {
    "급성비인두염": "감기", "급성위장관염": "장염", "치핵": "치질",
    "구강궤양": "구내염", "내향성발톱": "내성발톱", "다래끼": "맥립종",
    "구순포진": "입술포진", "손목터널증후군": "수근관증후군", "건염": "힘줄염",
    "참호족": "침수족", "열탈진": "일사병"
  };
  const alternative = displayNames[d.name];
  return d.name + (alternative ? " (" + alternative + ")" : "");
}
function showDetail(d, moveToDetail = false) {
  selectedName = d.name;
  detail.replaceChildren(element("div", d.category + " · 질환 정보"), element("h2", diseaseLabel(d)), element("p", d.definition));
  detail.firstChild.className = "kicker";
  detail.append(element("h3", "주요 증상"), bullet(d.symptoms), element("h3", "생활 관리"), bullet(d.care));
  const warning = document.createElement("div"); warning.className = "warning";
  warning.append(element("h3", "주의사항"), bullet(d.warnings)); detail.append(warning);
  const sources = document.createElement("ul"); sourcesInto(sources, d.sources);
  detail.append(element("h3", "참고 출처"), sources);
  list.querySelectorAll("button").forEach(b => {
    b.classList.toggle("active", b.dataset.disease === selectedName);
    b.setAttribute("aria-pressed", String(b.dataset.disease === selectedName));
  });
  if (moveToDetail) {
    if (typeof detail.animate === "function" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // 빠르게 다른 질환을 선택하면 이전 효과를 종료하고 새 내용만 강조합니다.
      detail.getAnimations().forEach(animation => animation.cancel());
      detail.animate([{ opacity: .55, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 280, easing: "cubic-bezier(.22,1,.36,1)" });
    }
    detail.setAttribute("tabindex", "-1");
    detail.focus({ preventScroll: true });
    detail.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  }
}
function showList() {
  const word = normalizeSearch(searchInput.value);
  const result = diseases.filter(d => (selectedCategory === "전체" || d.category === selectedCategory)
    && [d.name, ...(d.aliases || []), ...d.symptoms].some(text => normalizeSearch(text).includes(word)));
  result.sort((a, b) => {
    const score = d => normalizeSearch(d.name) === word ? 0 : (d.aliases || []).some(x => normalizeSearch(x) === word) ? 1 : 2;
    return word ? score(a) - score(b) : 0;
  });
  list.replaceChildren();
  document.querySelector("#resultCount").textContent = result.length + "개 질환";
  result.forEach(d => {
    const li = document.createElement("li"); const b = element("button", diseaseLabel(d));
    b.dataset.disease = d.name;
    b.addEventListener("click", () => showDetail(d, true)); li.append(b); list.append(li);
  });
  if (result.length) showDetail(result.find(d => d.name === selectedName) || result[0]);
  else { list.append(element("li", "검색 결과가 없습니다.")); detail.replaceChildren(element("p", "다른 검색어를 입력해 주세요.")); }
}
["전체", ...new Set(diseases.map(d => d.category))].forEach(c => {
  const b = element("button", c);
  b.classList.toggle("active", c === selectedCategory);
  b.addEventListener("click", () => {
    selectedCategory = c;
    categoryBox.querySelectorAll("button").forEach(x => x.classList.toggle("active", x === b));
    showList();
  });
  categoryBox.append(b);
});
searchInput.addEventListener("input", () => {
  // 새 검색은 전체 분류에서 시작해 이전 필터 때문에 질환이 숨겨지지 않게 합니다.
  selectedCategory = "전체";
  categoryBox.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.textContent === "전체"));
  showList();
});
showList();
// 건강정보는 현재 페이지에서만 유지합니다.
const myConditions = new Set();
const conditionBox = document.querySelector("#myConditions");
function renderConditions() {
  conditionBox.replaceChildren();
  if (!myConditions.size) conditionBox.append(element("span", "아직 등록된 질환이 없어요."));
  myConditions.forEach(name => {
    const button = element("button", name + " ×");
    button.type = "button";
    button.setAttribute("aria-label", name + " 삭제");
    button.addEventListener("click", () => { myConditions.delete(name); renderConditions(); });
    conditionBox.append(button);
  });
}
function mentionedDiseases(text) {
  return diseases.filter(d => [d.name, ...(d.aliases || []), ...(d.name === "당뇨병" ? ["당뇨"] : [])].some(name => text.includes(name)));
}
function updateConditions(question) {
  // 입력 중 자모가 분리되거나 자주 틀리는 보유 표현만 보정합니다.
  // 질환명 자체를 비슷한 다른 질환으로 추측해 등록하지 않습니다.
  question = question
    .replace(/ㅣ\s*ㅇ?\s*ㅆ\s*음|ㅇ\s*ㅆ\s*음|잇음|있슴|이씀|잇슴/g, "있음")
    .replace(/잇어|이써/g, "있어")
    .replace(/업슴|업음|없슴/g, "없음");
  if (/엄마|아빠|어머니|아버지|친구|가족|예를|만약|이라면|있으면|있다면|일까|인가요/.test(question)) return { changed: false, names: [] };
  const names = [];
  for (const d of mentionedDiseases(question)) {
    const aliases = [d.name, ...(d.aliases || []), ...(d.name === "당뇨병" ? ["당뇨"] : [])];
    const alias = aliases.find(name => question.includes(name));
    const after = question.slice(question.indexOf(alias) + alias.length);
    const clause = after.split(/[.!?？\n]/)[0];
    if (/^(?:은|는|을|를|이|가)?\s*(?:삭제|지워|빼\s*줘|등록\s*해제)/.test(clause)) {
      myConditions.delete(d.name); names.push(d.name); continue;
    }
    if (/^(?:은|는|이|가|도)?\s*(?:없|아니|완치)/.test(clause)) continue;
    if (/^(?:을|를|이|가|도|은|는)?\s*(?:있(?:어|어요|습니다|음|다)|앓고\s*있|진단(?:을)?\s*받|환자|가지고\s*있)/.test(clause)) {
      myConditions.add(d.name); names.push(d.name);
    }
  }
  if (names.length) renderConditions();
  return { changed: !!names.length, names };
}
renderConditions();
const chat = document.querySelector("#chat");
function message(kind, text, sources = []) {
  const box = element("div", text); box.className = "msg " + kind;
  if (sources.length) {
    const ul = document.createElement("ul"); sourcesInto(ul, sources); box.append(ul);
  }
  chat.append(box); chat.scrollTop = chat.scrollHeight;
}
function smallTalkResponse(raw) {
  // 문장 전체가 짧은 인사일 때만 처리해 건강 질문을 가로채지 않습니다.
  let text = raw.toLowerCase().replace(/[\s\p{P}\p{S}]/gu, "").replace(/[ㅋㅎ]+$/u, "")
    // 자모 정규화 전에 초성을 풀어 겹받침 ㄳ도 함께 인식합니다.
    .replace(/ㅎㅇ/g, "안녕")
    .replace(/ㄳ|ㄱㅅㅇ?/g, "감사")
    .replace(/ㄱㅁㅇ/g, "고마워")
    .replace(/ㅂㅂ/g, "잘가")
    .normalize("NFKC");
  const greetings = /안녕하세요|안녕하십니까|안녕하세용|안녕|반갑습니다|반가워요|반가워|좋은아침이에요|좋은아침|hello|hi/gu;
  const thanks = /감사합니다|감사해요|감사해|감사|고맙습니다|고마워요|고마워|고마웡|도움이됐어요|도움됐어|thanks|thankyou|땡큐/gu;
  const farewells = /안녕히계세요|안녕히가세요|다음에봐요|다음에봐|잘있어|잘가요|잘가|수고하셨습니다|수고했어|bye/gu;
  const hasThanks = new RegExp(thanks.source, "u").test(text);
  const hasFarewell = new RegExp(farewells.source, "u").test(text);
  const hasGreeting = new RegExp(greetings.source, "u").test(text);
  // 긴 표현부터 지워 '안녕히 계세요'가 '안녕'에 먼저 걸리지 않게 합니다.
  text = text.replace(farewells, "").replace(thanks, "").replace(greetings, "");
  if (text || !(hasThanks || hasFarewell || hasGreeting)) return null;
  if (hasFarewell) return "이용해 주셔서 감사합니다. 건강한 하루 보내세요!";
  if (hasThanks) return "도움이 되었다니 다행이에요! 더 궁금한 건강정보가 있으면 물어보세요.";
  return "안녕하세요! 메디온입니다. 궁금한 질환의 증상이나 관리 방법을 물어보세요.";
}
function askLocal(raw, alreadyShown = false) {
  const q = raw.trim(); if (!q) return;
  const intent = normalizeSearch(q);
  if (!alreadyShown) message("me", q);
  const smallTalk = smallTalkResponse(q);
  if (smallTalk) { message("bot", smallTalk); return; }
  if (/가슴.*(통증|아파|아프|답답)|숨.*(못|차|안 쉬)|호흡곤란|마비|말.*어눌|의식.*없|쓰러졌/.test(q)) {
    message("bot urgent", "응급 신호가 의심됩니다. 지금 즉시 119에 연락하세요."); return;
  }
  if (/복용|용량|처방|약을|약은|인슐린.*맞/.test(q)) {
    message("bot", "약의 종류나 용량은 의사 또는 약사와 상담해 주세요."); return;
  }
  const matched = mentionedDiseases(intent).sort((a,b) => b.name.length - a.name.length)[0];
  const name = /저혈당/.test(intent) ? "저혈당" : matched ? matched.name : /고혈압|혈압/.test(q) ? "고혈압" : /당뇨|혈당/.test(q) ? "당뇨병" : myConditions.size === 1 ? [...myConditions][0] : "";
  const d = diseases.find(x => x.name === name);
  const key = /주의|위험|응급|대처/.test(intent) || (name === "저혈당" && /어떻게/.test(intent)) ? "warnings" : /증상/.test(intent) ? "symptoms" : /관리|식사|음식|운동|예방|생활/.test(intent) ? "care" : /뭐|정의|무엇|란/.test(intent) ? "definition" : name === "저혈당" ? "warnings" : null;
  if (!d && key && myConditions.size > 1) {
    message("bot", "등록한 질환 중 어떤 질환에 관해 궁금하신가요? " + [...myConditions].join(", ") + " 중 질환 이름을 함께 적어 주세요."); return;
  }
  if (!d || !key) {
    message("bot", "지금 등록된 자료만으로는 답을 찾기 어렵습니다. 질환 이름을 함께 적거나 질문을 조금 바꿔 다시 물어보세요. 예를 들어 ‘고혈압 증상’이나 ‘당뇨병 관리 방법’처럼 질문해 보세요.");
    return;
  }
  const answer = d[key];
  message("bot", Array.isArray(answer) ? answer.map(x => "· " + x).join("\n") : answer, d.sources);
}
document.querySelector("#askForm").addEventListener("submit", e => {
  e.preventDefault(); const input = document.querySelector("#question"); askQuestion(input.value); input.value = "";
});
document.querySelectorAll("#examples button").forEach(b => b.addEventListener("click", () => {
  document.querySelector("#aiStatus").textContent = "이번 답변 · 예시 질문은 출처를 확인한 등록 자료로 바로 안내합니다.";
  askLocal(b.textContent);
}));
