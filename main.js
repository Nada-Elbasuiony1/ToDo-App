

// === INIT JS-CONFETTI ===
const jsConfetti = new JSConfetti();

// === VARIABLES ===
const addBtn = document.getElementById("new-task");
const inputBtn = document.getElementById("taskInput");
const progress = document.querySelector(".progress");
const number = document.getElementById("number-task");
const list = document.getElementById("task-list");
const tasks = [];
// === LOAD SAVED TASKS ON PAGE LOAD(local storage) ===

document.addEventListener("DOMContentLoaded", () => {
  const savedTasks = JSON.parse(localStorage.getItem("tasks"));
  if (savedTasks) {
    savedTasks.forEach(task => tasks.push(task));
    renderTasks();
    updateStatus();
  }
});

// === ADD TASK ===
addBtn.addEventListener("click", (e) => {
  e.preventDefault();
  addTask();
});

function addTask() {
  const text = inputBtn.value.trim();
  if (text) {
    tasks.push({ name: text, completed: false });
    saveAndRender();
    inputBtn.value = "";
  }
}

// === RENDER TASKS ===
function renderTasks() {
  list.innerHTML = "";

  tasks.forEach((task, i) => {
    const listItem = document.createElement("li");
    listItem.innerHTML = `
      <div class="taskItem">
        <div class="task ${task.completed ? 'completed' : ''}">
          <input 
            type="checkbox" 
            ${task.completed ? 'checked' : ''} 
            onchange="toggleTaskComplete(${i})"
          >
          <p>${task.name}</p>
        </div>
        <div class="icons">
          <img src="./img/bin.png" alt="delete" onclick="deleteTask(${i})">
          <img src="./img/edit.png" alt="edit" onclick="editTask(${i})">
        </div>
      </div>
    `;
    list.appendChild(listItem);
  });

  updateStatus();
}

// === EDIT TASK ===
function editTask(index) {
  inputBtn.value = tasks[index].name;
  tasks.splice(index, 1);
  saveAndRender();
}

// === DELETE TASK ===
function deleteTask(index) {
  tasks.splice(index, 1);
  saveAndRender();
}

// === TOGGLE COMPLETE TASK ===
function toggleTaskComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveAndRender();
}

// === UPDATE STATUS AND PROGRESS BAR ===
function updateStatus() {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const rate = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

  progress.style.width = `${rate}%`;
  number.innerHTML = `${completedTasks} / ${totalTasks}`;

  // CONFETTI WHEN ALL TASKS COMPLETED
  if (totalTasks > 0 && completedTasks === totalTasks) {
    jsConfetti.addConfetti()
  }
}

// === SAVE TO LOCALSTORAGE AND RENDER ===
function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}
