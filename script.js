// -------- TO DO --------
// -------- TO DO --------
function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") return;

  let li = document.createElement("li");

  li.innerHTML = `
    <span>${task}</span>
    <button onclick="deleteTask(this)">❌</button>
  `;

  li.querySelector("span").onclick = function() {
    li.style.textDecoration = "line-through";
  };

  document.getElementById("taskList").appendChild(li);

  saveTasks();
  input.value = "";
}

function deleteTask(button) {
  button.parentElement.remove();
  saveTasks();
}

function saveTasks() {
  let tasks = [];
  document.querySelectorAll("#taskList li span").forEach(span => {
    tasks.push(span.innerText);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span>${task}</span>
      <button onclick="deleteTask(this)">❌</button>
    `;

    li.querySelector("span").onclick = function() {
      li.style.textDecoration = "line-through";
    };

    document.getElementById("taskList").appendChild(li);
  });
}

// -------- NOTES --------
function addNote() {
  let title = document.getElementById("noteTitle").value;
  let content = document.getElementById("noteContent").value;

  if (!title || !content) return;

  let note = { title, content };

  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push(note);

  localStorage.setItem("notes", JSON.stringify(notes));

  displayNotes();
}

function searchNotes() {
  let query = document.getElementById("searchNote").value.toLowerCase();
  let notes = document.querySelectorAll("#notesContainer div");

  notes.forEach(note => {
    let text = note.innerText.toLowerCase();
    note.style.display = text.includes(query) ? "block" : "none";
  });
}

function displayNotes() {
  let container = document.getElementById("notesContainer");
  container.innerHTML = "";

  let notes = JSON.parse(localStorage.getItem("notes")) || [];

  notes.forEach(n => {
    let div = document.createElement("div");
    div.innerHTML = `<h3>${n.title}</h3><p>${n.content}</p>`;
    container.appendChild(div);
  });
}

// -------- QUOTES --------
let quotes = [
  "Stay consistent.",
  "Small steps every day.",
  "Discipline beats motivation.",
  "Focus on progress."
];

function generateQuote() {
  let random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[random];
}

// -------- DARK MODE --------
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

// -------- LOAD DATA --------
window.onload = function () {
  loadTasks();
  displayNotes();
  generateQuote();
};