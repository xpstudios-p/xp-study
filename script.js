let xp = 0;
let streak = 1;

function show(id) {
  document
    .querySelectorAll(".section")
    .forEach((s) => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

/* 📝 NOTES */
function saveNote() {
  let text = document.getElementById("noteInput").value;
  if (!text) return;

  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push(text);

  localStorage.setItem("notes", JSON.stringify(notes));
  document.getElementById("noteInput").value = "";

  renderNotes();
  addXP(5);
}

function renderNotes() {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  let list = document.getElementById("noteList");

  list.innerHTML = "";

  notes.forEach((n) => {
    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <p>${n}</p>
      <button onclick="download('${n}')">⬇ Download</button>
    `;

    list.appendChild(div);
  });
}

function download(text) {
  const blob = new Blob([text], { type: "text/plain" });
  const a = document.createElement("a");

  a.href = URL.createObjectURL(blob);
  a.download = "XP_Note.txt";
  a.click();
}

/* 🎯 STUDENT FRIENDLY QUIZ (WAEC STYLE) */

const questions = [
  {
    q: "What is the function of chlorophyll in plants?",
    options: ["Photosynthesis", "Respiration", "Digestion", "Excretion"],
    answer: 0,
  },
  {
    q: "What is 2 + 2 × 2?",
    options: ["6", "8", "4", "10"],
    answer: 0,
  },
  {
    q: "Which organ pumps blood?",
    options: ["Lungs", "Heart", "Liver", "Kidney"],
    answer: 1,
  },
];

let current = 0;

function loadQuiz() {
  let q = questions[current];

  document.getElementById("quizBox").innerHTML = `
    <h3>${q.q}</h3>
    ${q.options
      .map((opt, i) => `<button onclick="answer(${i})">${opt}</button>`)
      .join("")}
  `;
}

function answer(i) {
  let q = questions[current];

  if (i === q.answer) {
    document.getElementById("result").innerText = "✅ Correct 😤🔥";
    addXP(10);
  } else {
    document.getElementById("result").innerText = "❌ Wrong, try again";
  }
}

function nextQuestion() {
  current = (current + 1) % questions.length;
  loadQuiz();
}

/* ⭐ XP SYSTEM */
function addXP(value) {
  xp += value;
  document.getElementById("xp").innerText = xp;
}

/* INIT */
renderNotes();
loadQuiz();
function show(id) {
  document.querySelectorAll(".section").forEach((s) => {
    s.classList.add("hidden");
  });

  document.getElementById(id).classList.remove("hidden");
}
