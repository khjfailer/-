const KEY = "healthRecords";
const recordForm = document.getElementById("recordForm");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const saveButton = document.getElementById("saveButton");
const statusText = document.getElementById("status");
const recordList = document.getElementById("records");
let editingId = null;
let draggedRecordId = null;
function orderRecords(records) {
  return [...records.filter(r => r.pinned), ...records.filter(r => !r.pinned)];
}
function loadRecords() {
  try {
    const records = JSON.parse(localStorage.getItem(KEY)) || [];
    if (!Array.isArray(records) || records.some(r => !r || typeof r.title !== "string" || typeof r.content !== "string")) throw new Error();
    return orderRecords(records);
  } catch {
    statusText.textContent = "저장된 기록을 읽지 못했습니다. 기존 데이터는 변경하지 않았습니다.";
    return null;
  }
}
function saveRecords(records) {
  try { localStorage.setItem(KEY, JSON.stringify(orderRecords(records))); return true; }
  catch { statusText.textContent = "저장하지 못했습니다. 브라우저 저장 공간을 확인하세요."; return false; }
}
function resetForm() {
  editingId = null; recordForm.reset(); saveButton.textContent = "저장";
  document.querySelector("#cancelEdit").hidden = true;
}
document.querySelector("#cancelEdit").addEventListener("click", resetForm);
recordForm.addEventListener("submit", event => {
  event.preventDefault();
  const records = loadRecords();
  if (!records) return;
  const title = titleInput.value.trim(), content = contentInput.value.trim();
  if (!title || !content) { statusText.textContent = "제목과 내용을 입력하세요."; return; }
  const old = records.find(r => r.id === editingId);
  if (old) { old.title = title; old.content = content; }
  else records.unshift({ id: Date.now(), title, content, pinned: false, date: new Date().toLocaleDateString("ko-KR") });
  if (!saveRecords(records)) return;
  resetForm(); showRecords(); statusText.textContent = "저장했습니다.";
});
function makeElement(tag, text) {
  const el = document.createElement(tag); el.textContent = text; return el;
}
function focusRecordAction(id, action) {
  const button = [...recordList.querySelectorAll("button")].find(b => b.dataset.recordId === String(id) && b.dataset.action === action);
  button?.focus({ preventScroll: true });
}
function toggleRecordPin(id) {
  const records = loadRecords(); if (!records) return;
  const index = records.findIndex(r => r.id === id); if (index < 0) return;
  const [record] = records.splice(index, 1); record.pinned = !record.pinned;
  records.splice(record.pinned ? 0 : records.filter(r => r.pinned).length, 0, record);
  if (!saveRecords(records)) return;
  showRecords(); statusText.textContent = record.pinned ? "기록을 맨 위에 고정했습니다." : "고정을 해제했습니다.";
  focusRecordAction(id, "pin");
}
function moveRecordTo(id, groupIndex) {
  const records = loadRecords(); if (!records) return false;
  const record = records.find(r => r.id === id); if (!record) return false;
  const group = records.filter(r => !!r.pinned === !!record.pinned);
  const from = group.findIndex(r => r.id === id), to = Math.max(0, Math.min(group.length - 1, groupIndex));
  if (from === to) return false;
  group.splice(from, 1); group.splice(to, 0, record);
  const others = records.filter(r => !!r.pinned !== !!record.pinned);
  if (!saveRecords(record.pinned ? [...group, ...others] : [...others, ...group])) return false;
  showRecords(); statusText.textContent = "기록 순서를 변경했습니다."; return true;
}
function dropRecordOn(id, targetId, after) {
  const records = loadRecords(); if (!records || id === targetId) return;
  const record = records.find(r => r.id === id), target = records.find(r => r.id === targetId);
  if (!record || !target) return;
  if (!!record.pinned !== !!target.pinned) {
    statusText.textContent = "고정된 기록은 위쪽에 유지됩니다. 같은 그룹 안으로 이동하거나 고정을 변경하세요."; return;
  }
  const group = records.filter(r => !!r.pinned === !!record.pinned && r.id !== id);
  moveRecordTo(id, group.findIndex(r => r.id === targetId) + (after ? 1 : 0));
}
function showRecords() {
  const records = loadRecords(); if (!records) return;
  recordList.replaceChildren();
  if (!records.length) { recordList.append(makeElement("p", "아직 저장된 기록이 없습니다.")); return; }
  let lastGroup = null;
  records.forEach(record => {
    const pinned = !!record.pinned;
    if (lastGroup !== pinned) { recordList.append(makeElement("h3", pinned ? "상단 고정" : "일반 기록")); lastGroup = pinned; }
    const card = document.createElement("article"); card.className = "record" + (pinned ? " pinned-record" : "");
    const tools = document.createElement("div"); tools.className = "record-tools";
    const makeButton = (label, action, handler) => {
      const b = makeElement("button", label); b.type = "button"; b.dataset.recordId = String(record.id); b.dataset.action = action;
      b.addEventListener("click", handler); return b;
    };
    const pinButton = makeButton(pinned ? "고정 해제" : "상단 고정", "pin", () => toggleRecordPin(record.id));
    pinButton.setAttribute("aria-pressed", String(pinned));
    const editButton = makeButton("수정", "edit", () => {
      editingId = record.id; titleInput.value = record.title; contentInput.value = record.content;
      saveButton.textContent = "수정 저장"; document.querySelector("#cancelEdit").hidden = false; titleInput.focus();
    });
    const deleteButton = makeButton("삭제", "delete", () => {
      if (!confirm("이 기록을 삭제할까요?")) return;
      const current = loadRecords();
      if (!current || !saveRecords(current.filter(r => r.id !== record.id))) return;
      if (editingId === record.id) resetForm();
      showRecords(); statusText.textContent = "삭제했습니다.";
    });
    const summaryBox = document.createElement("div");
    tools.append(pinButton, editButton, makeButton("핵심 정리", "summary", () => renderSummary(record.content, summaryBox)), deleteButton);
    const ordering = document.createElement("div"); ordering.className = "record-order";
    const group = records.filter(r => !!r.pinned === pinned), position = group.findIndex(r => r.id === record.id);
    const handle = makeElement("span", "⠿ 드래그"); handle.className = "drag-handle"; handle.draggable = true;
    handle.title = "원하는 위치로 끌어 놓으세요. 이동 버튼과 순서 선택도 사용할 수 있습니다.";
    handle.addEventListener("dragstart", event => {
      draggedRecordId = record.id; event.dataTransfer.effectAllowed = "move"; event.dataTransfer.setData("text/plain", String(record.id)); card.classList.add("dragging");
    });
    handle.addEventListener("dragend", () => {
      draggedRecordId = null; card.classList.remove("dragging");
      recordList.querySelectorAll(".drop-before, .drop-after").forEach(el => el.classList.remove("drop-before", "drop-after"));
    });
    card.addEventListener("dragover", event => {
      if (draggedRecordId === null || draggedRecordId === record.id) return;
      event.preventDefault(); event.dataTransfer.dropEffect = "move";
      const after = event.clientY > card.getBoundingClientRect().top + card.offsetHeight / 2;
      card.classList.toggle("drop-after", after); card.classList.toggle("drop-before", !after);
    });
    card.addEventListener("dragleave", event => {
      if (!card.contains(event.relatedTarget)) card.classList.remove("drop-before", "drop-after");
    });
    card.addEventListener("drop", event => {
      event.preventDefault(); card.classList.remove("drop-before", "drop-after");
      if (draggedRecordId !== null) dropRecordOn(draggedRecordId, record.id, event.clientY > card.getBoundingClientRect().top + card.offsetHeight / 2);
      draggedRecordId = null;
    });
    const up = makeButton("↑ 위로", "up", () => { if (moveRecordTo(record.id, position - 1)) focusRecordAction(record.id, "pin"); });
    const down = makeButton("↓ 아래로", "down", () => { if (moveRecordTo(record.id, position + 1)) focusRecordAction(record.id, "pin"); });
    up.disabled = position === 0; down.disabled = position === group.length - 1;
    const select = document.createElement("select"); select.setAttribute("aria-label", record.title + " 그룹 내 순서");
    group.forEach((r, i) => { const option = makeElement("option", (i + 1) + "번째"); option.value = String(i); select.append(option); });
    select.value = String(position);
    select.addEventListener("change", () => { moveRecordTo(record.id, Number(select.value)); focusRecordAction(record.id, "pin"); });
    ordering.append(handle, up, down, select);
    card.append(makeElement("h4", record.title), makeElement("small", record.date || ""), makeElement("p", record.content), tools, ordering, summaryBox);
    recordList.append(card);
  });
}
showRecords();
