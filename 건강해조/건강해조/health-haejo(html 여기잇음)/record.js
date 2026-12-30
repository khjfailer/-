// ===== 1. 준비 =====
const KEY = "healthRecords"; // 저장 공간에서 쓸 이름
const recordForm = document.getElementById("recordForm");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const saveButton = document.getElementById("saveButton");
const statusText = document.getElementById("status");
const recordList = document.getElementById("records");
let editingId = null; // 수정 중인 기록 번호 (없으면 새 기록)

// 기록 탭 보여주기/숨기기
document.querySelectorAll("nav button").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("record").hidden = button.dataset.page !== "record";
  });
});

// ===== 2. 불러오기와 저장하기 (핵심) =====
function loadRecords() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []; // 글자 -> 목록
  } catch (error) {
    statusText.textContent = "저장된 기록을 읽지 못했습니다.";
    return null;
  }
}
function saveRecords(records) {
  try {
    localStorage.setItem(KEY, JSON.stringify(records)); // 목록 -> 글자
    return true;
  } catch (error) {
    statusText.textContent = "저장에 실패했습니다.";
    return false;
  }
}

// ===== 3. 저장 버튼 =====
recordForm.addEventListener("submit", event => {
  event.preventDefault();
  const records = loadRecords();
  if (!records) return;
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();
  if (!title || !content) {
    statusText.textContent = "제목과 내용을 입력해 주세요.";
    return;
  }
  const old = records.find(r => r.id === editingId);
  if (old) {
    old.title = title;
    old.content = content;
  } else {
    records.unshift({ id: Date.now(), title: title, content: content, date: new Date().toLocaleDateString("ko-KR") });
  }
  if (!saveRecords(records)) return;
  resetForm();
  statusText.textContent = "저장했습니다.";
  showRecords();
});

function resetForm() {
  editingId = null;
  recordForm.reset();
  saveButton.textContent = "저장";
}

// ===== 4. 목록 보여주기, 수정, 삭제 =====
function makeElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text; // 입력한 글을 글자 그대로 표시
  return element;
}

function showRecords() {
  const records = loadRecords();
  if (!records) return;
  recordList.innerHTML = "";
  records.forEach(record => {
    const card = document.createElement("div");
    card.className = "record";

    const editButton = makeElement("button", "수정");
    editButton.addEventListener("click", () => {
      editingId = record.id;
      titleInput.value = record.title;
      contentInput.value = record.content;
      saveButton.textContent = "수정 저장";
      titleInput.focus();
    });

    const deleteButton = makeElement("button", "삭제");
    deleteButton.addEventListener("click", () => {
      if (!confirm("이 기록을 삭제할까요?")) return;
      const current = loadRecords();
      if (!current || !saveRecords(current.filter(r => r.id !== record.id))) return;
      if (editingId === record.id) resetForm();
      statusText.textContent = "삭제했습니다.";
      showRecords();
    });

    card.append(makeElement("h3", record.title), makeElement("small", record.date),
      makeElement("p", record.content), editButton, deleteButton);
    recordList.appendChild(card);
  });
}
showRecords();
