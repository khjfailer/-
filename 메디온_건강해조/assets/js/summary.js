// ===== 핵심 정리 (AI가 아닌 단어 기준 자동 분류) =====

// 1. 분류 규칙: 위에서부터 먼저 맞는 곳에 들어감
const RULES = [
  ["주의", /주의|위험|응급|119|즉시|심해지|어지러|통증/],
  ["진료 일정", /진료|예약|방문|외래|검사|주 ?뒤|주 ?후|개월/],
  ["약", /약|복용|인슐린|처방/],
  ["측정", /혈압|혈당|체중|재세요|측정/],
  ["식사", /음식|식사|싱겁|염분|소금|술|드세요/],
  ["운동", /운동|걷기|산책/]
];

// 2. 글을 문장으로 나누고 분류하기
function classify(text) {
  const sentences = text.split(/\n|(?<=[.?!])\s+/).map(s => s.trim()).filter(s => s);
  const groups = {};
  sentences.forEach(sentence => {
    const rule = RULES.find(r => r[1].test(sentence));
    const name = rule ? rule[0] : "기타";
    if (!groups[name]) groups[name] = [];
    groups[name].push(sentence);
  });
  return groups;
}

// 3. 정리 결과 그리기 (저장된 기록 카드에서 사용)
function renderSummary(text, box) {
  box.innerHTML = "";
  box.className = "summary";
  const groups = classify(text);
  const names = Object.keys(groups);

  const notice = document.createElement("small");
  notice.textContent = names.length
    ? "단어 기준 자동 분류입니다. 틀릴 수 있으니 원문을 확인하세요."
    : "정리할 내용을 먼저 입력해 주세요.";
  box.appendChild(notice);

  names.forEach(name => {
    const title = document.createElement("h4");
    title.textContent = name;
    const list = document.createElement("ul");
    groups[name].forEach(sentence => {
      const item = document.createElement("li");
      item.textContent = sentence;
      list.appendChild(item);
    });
    box.append(title, list);
  });
}
