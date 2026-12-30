// ===== 음성을 글자로 바꾸기 (Chrome, Edge) =====
const voiceButton = document.getElementById("voiceButton");
const voiceAgree = document.getElementById("voiceAgree");
const voiceStatus = document.getElementById("voiceStatus");
const textArea = document.getElementById("content");

// 브라우저가 가진 음성 인식 기능 찾기
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let listening = false;

if (!Recognition) {
  voiceButton.disabled = true;
  voiceStatus.textContent = "이 브라우저는 음성 인식을 지원하지 않습니다. 직접 입력해 주세요.";
} else {
  const recognition = new Recognition();
  recognition.lang = "ko-KR";          // 한국어
  recognition.continuous = true;       // 잠깐 쉬어도 계속 듣기
  recognition.interimResults = true;   // 말하는 중간 결과도 받기

  // 1. 버튼: 시작 또는 중지
  voiceButton.addEventListener("click", () => {
    if (listening) {
      recognition.stop();
      return;
    }
    if (!voiceAgree.checked) {
      voiceStatus.textContent = "먼저 녹음 동의에 체크해 주세요.";
      return;
    }
    recognition.start();
    listening = true;
    voiceButton.textContent = "말하기 중지";
    voiceStatus.textContent = "듣고 있어요.";
  });

  // 2. 중간 결과는 미리보기로, 확정된 문장은 내용 칸으로
  recognition.addEventListener("result", event => {
    let preview = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const text = event.results[i][0].transcript.trim();
      if (event.results[i].isFinal) {
        textArea.value += text + "\n";
      } else {
        preview += text + " ";
      }
    }
    voiceStatus.textContent = preview ? "듣는 중: " + preview : "듣고 있어요.";
  
  });// 3. 오류와 종료
  let failed = false;
  recognition.addEventListener("start", () => failed = false);
  recognition.addEventListener("error", event => {
    failed = true;
    voiceStatus.textContent = "음성 인식 오류: " + event.error;
  });
  recognition.addEventListener("end", () => {
    listening = false;
    voiceButton.textContent = "말하기 시작";
    if (!failed) voiceStatus.textContent = "멈췄습니다. 글을 확인하고 고쳐 주세요.";
  });

  // 저장하거나 다른 탭으로 가면 녹음 끄기
  document.getElementById("recordForm").addEventListener("submit", () => recognition.abort());
  document.querySelectorAll("nav button").forEach(button => {
    button.addEventListener("click", () => recognition.abort());
  });
}
