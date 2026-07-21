const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskForm = document.getElementById("taskForm");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span class="task-text" onclick="toggleTask(${index})">${task.text}</span>
      <button class="delete-btn" onclick="deleteTask(${index})">❌</button>
    `;

    taskList.appendChild(li);
  });
}

function addTask() {
  const task = taskInput.value.trim();

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  tasks.push({
    text: task,
    completed: false
  });

  saveTasks();
  renderTasks();
  taskInput.value = "";
  taskInput.focus();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function clearInputOnEnter(event) {
  if (event.key === "Enter") {
    addTask();
  }
}

taskForm.addEventListener("submit", function (e) {
  e.preventDefault();
  addTask();
});

taskInput.addEventListener("keydown", clearInputOnEnter);

renderTasks();