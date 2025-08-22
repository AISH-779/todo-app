

// ✅ Right (works both locally & on Render)
const API = "/api/tasks";

let allTasks = [];
let currentFilter = "all";

async function fetchTasks() {
  const res = await fetch(API);
  allTasks = await res.json();
  renderTasks();
}

async function addTask() {
  const name = document.getElementById("taskInput").value;
  const dueDate = document.getElementById("dueDate").value;
  const priority = document.getElementById("priority").value;

  if (!name) return alert("Enter task name");

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, dueDate, priority })
  });
  document.getElementById("taskInput").value = "";
  document.getElementById("dueDate").value = "";
  document.getElementById("priority").value = "Medium";
  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  fetchTasks();
}

async function toggleTask(id, done) {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done: !done })
  });
  fetchTasks();
}

async function editTask(id, oldName) {
  const newName = prompt("Edit task:", oldName);
  if (newName) {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName })
    });
    fetchTasks();
  }
}

function filterTasks(type) {
  currentFilter = type;
  renderTasks();
}

function renderTasks() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  let filtered = allTasks.filter(t => t.name.toLowerCase().includes(search));

  if (currentFilter === "done") filtered = filtered.filter(t => t.done);
  if (currentFilter === "pending") filtered = filtered.filter(t => !t.done);

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  filtered.forEach(task => {
    const div = document.createElement("div");
    div.className = "task";
    div.innerHTML = `
      <span class="${task.done ? 'completed' : ''}">
        ${task.name} (📅 ${task.dueDate ? task.dueDate.split("T")[0] : "No date"} | ⚡ ${task.priority})
      </span>
      <span>
        <button onclick="toggleTask('${task._id}', ${task.done})">${task.done ? "Undo" : "Done"}</button>
        <button onclick="editTask('${task._id}', '${task.name}')">Edit</button>
        <button onclick="deleteTask('${task._id}')">❌</button>
      </span>
    `;
    list.appendChild(div);
  });

  // Stats
  const completed = allTasks.filter(t => t.done).length;
  const pending = allTasks.length - completed;
  document.getElementById("stats").innerText =
    `✅ Completed: ${completed} | ⏳ Pending: ${pending} | Total: ${allTasks.length}`;
}

// Dark/Light Mode
function toggleTheme() {
  document.body.classList.toggle("dark");
}

fetchTasks();
