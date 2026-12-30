// 1. HTML에서 필요한 부분 찾아 두기
const searchInput = document.getElementById("search");
const categoryBox = document.getElementById("categories");
const list = document.getElementById("list");
const detail = document.getElementById("detail");

let selectedCategory = "전체";

// 2. 카테고리 버튼 만들기 (데이터에 있는 분류를 자동으로 모음)
const categories = ["전체", ...new Set(diseases.map(d => d.category))];
categories.forEach(category => {
  const button = document.createElement("button");
  button.textContent = category;
  if (category === selectedCategory) button.className = "active";
  button.addEventListener("click", () => {
    selectedCategory = category;
    categoryBox.querySelectorAll("button").forEach(b => b.className = "");
    button.className = "active";
    showList();
  });
  categoryBox.appendChild(button);
});

// 3. 검색어와 카테고리에 맞는 질환만 목록에 보여주기
function showList() {
  const word = searchInput.value.trim();
  const result = diseases.filter(d =>
    (selectedCategory === "전체" || d.category === selectedCategory) &&
    (d.name.includes(word) || d.symptoms.join(" ").includes(word))
  );

  list.innerHTML = "";
  if (result.length === 0) {
    list.innerHTML = "<li>검색 결과가 없습니다. 다른 단어로 검색해 보세요.</li>";
  }
  result.forEach(disease => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.textContent = disease.name;
    button.addEventListener("click", () => showDetail(disease));
    li.appendChild(button);
    list.appendChild(li);
  });
}

// 4. 배열을 화면용 목록 글자로 바꾸기
function toList(items) {
  return "<ul>" + items.map(item => `<li>${item}</li>`).join("") + "</ul>";
}

// 5. 선택한 질환의 상세 정보 보여주기
function showDetail(disease) {
  const links = disease.sources.map(s =>
    `<a href="${s.url}" target="_blank" rel="noopener">${s.title}</a>`
  );
  detail.innerHTML = `
    <h2>${disease.name}</h2>
    <p>${disease.definition}</p>
    <h3>주요 증상</h3>${toList(disease.symptoms)}
    <h3>일상 간호</h3>${toList(disease.care)}
    <div class="warning"><h3>주의해야 할 상황</h3>${toList(disease.warnings)}</div>
    <h3>출처</h3>${toList(links)}
  `;
  detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// 6. 글자를 칠 때마다 목록 새로 그리기
searchInput.addEventListener("input", showList);
showList();
