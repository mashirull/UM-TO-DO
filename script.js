// script.js

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const errorMessage = document.getElementById("errorMessage");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


 // Save To Local Storage

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


//Update Stats

function updateStats() {
  totalTasks.textContent = tasks.length;

  const completed = tasks.filter(task => task.completed).length;

  completedTasks.textContent = completed;
  pendingTasks.textContent = tasks.length - completed;
}


//Render Tasks

function renderTasks() {

  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = `
      <div style="
        text-align:center;
        color:white;
        opacity:0.8;
        padding:20px;
      ">
        No tasks added yet ✨
      </div>
    `;
  }

  tasks.forEach((task, index) => {

    const li = document.createElement("li");
    li.classList.add("task-item");

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${task.completed ? "checked" : ""} />

        <span class="task-text ${task.completed ? "completed" : ""}">
          ${task.text}
        </span>
      </div>

      <div class="task-actions">

        <button class="action-btn edit-btn">
          <i class="fa-solid fa-pen"></i>
        </button>

        <button class="action-btn delete-btn">
          <i class="fa-solid fa-trash"></i>
        </button>

      </div>
    `;

    //Toggle Complete 

    const checkbox = li.querySelector("input");

    checkbox.addEventListener("change", () => {
      tasks[index].completed = checkbox.checked;

      saveTasks();
      renderTasks();
    });

    //Edit Task
    const editBtn = li.querySelector(".edit-btn");

    editBtn.addEventListener("click", () => {

      const updatedTask = prompt(
        "Edit your task:",
        task.text
      );

      if (updatedTask === null) return;

      if (updatedTask.trim() === "") {
        alert("Task cannot be empty!");
        return;
      }

      tasks[index].text = updatedTask.trim();

      saveTasks();
      renderTasks();
    });

    //Delete Task 

    const deleteBtn = li.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", () => {

      const confirmDelete = confirm(
        "Are you sure you want to delete this task?"
      );

      if (confirmDelete) {
        tasks.splice(index, 1);

        saveTasks();
        renderTasks();
      }
    });

    taskList.appendChild(li);
  });

  updateStats();
}


// Add Task

taskForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const taskText = taskInput.value.trim();

  /* Validation */
  if (taskText === "") {

    errorMessage.textContent =
      "Please enter a task!";

    return;
  }

  errorMessage.textContent = "";

  // Add New Task 

  const newTask = {
    text: taskText,
    completed: false
  };

  tasks.push(newTask);

  saveTasks();
  renderTasks();

  taskInput.value = "";
});


// Initial Render

renderTasks();