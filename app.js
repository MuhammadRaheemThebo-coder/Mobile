
const texts = {
  easy: [
    "The quick brown fox jumps over the lazy dog.",
    "Practice makes perfect. Keep typing every day.",
    "Speed and accuracy are both important for typing."
  ],
  medium: [
    "Typing is a skill that improves with consistent practice and focus. Try to maintain proper posture while typing.",
    "The internet has revolutionized how we communicate and work. Learning to type fast is essential in today's world.",
    "Success comes to those who are willing to work hard and never give up on their goals."
  ],
  hard: [
    "Artificial intelligence and machine learning are transforming industries worldwide. Developers must adapt to these rapid technological changes by continuously learning new programming languages and frameworks.",
    "The pursuit of excellence requires dedication, discipline, and the willingness to step outside your comfort zone. Every expert was once a beginner who refused to quit."
  ]
};

let currentText = "";
let startTime = null;
let timerInterval = null;
let timeLeft = 60;
let isTestRunning = false;
let bestWpm = localStorage.getItem('bestWpm') || 0;

document.getElementById('bestWpm').innerText = bestWpm;

function loadNewText() {
  const level = document.getElementById('difficulty').value;
  const arr = texts[level];
  currentText = arr[Math.floor(Math.random() * arr.length)];

  let html = '';
  currentText.split('').forEach((char, i) => {
    html += `<span id="char-${i}">${char}</span>`;
  });
  document.getElementById('typingText').innerHTML = html;
}

function startTimer() {
  if(isTestRunning) return;
  isTestRunning = true;
  startTime = new Date();

  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById('timer').innerText = timeLeft;

    if(timeLeft <= 0) {
      endTest();
    }
  }, 1000);
}

function checkTyping() {
  if(!isTestRunning) startTimer();

  const input = document.getElementById('typingInput').value;
  const chars = document.querySelectorAll('#typingText span');

  let correct = 0;
  let errors = 0;

  chars.forEach((span, i) => {
    const char = input[i];
    if(char == null) {
      span.className = i === input.length? 'current' : '';
    } else if(char === span.innerText) {
      span.className = 'correct';
      correct++;
    } else {
      span.className = 'incorrect';
      errors++;
    }
  });

  // Calculate WPM and Accuracy
  const timeElapsed = (new Date() - startTime) / 1000 / 60; // in minutes
  const words = input.trim().split(' ').length;
  const wpm = timeElapsed > 0? Math.round(words / timeElapsed) : 0;
  const accuracy = input.length > 0? Math.round((correct / input.length) * 100) : 100;

  document.getElementById('wpm').innerText = wpm;
  document.getElementById('accuracy').innerText = accuracy + '%';

  // Check if finished
  if(input.length === currentText.length) {
    endTest();
  }
}

function endTest() {
  clearInterval(timerInterval);
  isTestRunning = false;

  const finalWpm = parseInt(document.getElementById('wpm').innerText);
  const finalAccuracy = document.getElementById('accuracy').innerText;
  const wordsTyped = document.getElementById('typingInput').value.trim().split(' ').length;

  // Save best WPM
  if(finalWpm > bestWpm) {
    bestWpm = finalWpm;
    localStorage.setItem('bestWpm', bestWpm);
    document.getElementById('bestWpm').innerText = bestWpm;
  }

  document.getElementById('finalWpm').innerText = finalWpm + ' WPM';
  document.getElementById('finalAccuracy').innerText = 'Accuracy: ' + finalAccuracy;
  document.getElementById('finalWords').innerText = 'Words Typed: ' + wordsTyped;

  new bootstrap.Modal(document.getElementById('resultModal')).show();
}

function restartTest() {
  clearInterval(timerInterval);
  timeLeft = 60;
  isTestRunning = false;
  document.getElementById('timer').innerText = timeLeft;
  document.getElementById('wpm').innerText = 0;
  document.getElementById('accuracy').innerText = '100%';
  document.getElementById('typingInput').value = '';
  loadNewText();
  document.getElementById('typingInput').focus();
}

// Init
loadNewText();
document.getElementById('difficulty').addEventListener('change', restartTest);
