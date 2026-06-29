let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function addTask() {
  let input = document.getElementById("taskInput");
  if (input.value.trim() === "") return;

  tasks.push({
    text: input.value,
    status: "todo"
  });

  input.value = "";
  saveTasks();
}

// 🔥 DRAG START
function drag(event, index) {
  event.dataTransfer.setData("taskIndex", index);
}

// 🔥 ALLOW DROP
function allowDrop(event) {
  event.preventDefault();
}

// 🔥 DROP TASK INTO NEW COLUMN
function drop(event, newStatus) {
  event.preventDefault();
  let index = event.dataTransfer.getData("taskIndex");

  tasks[index].status = newStatus;
  saveTasks();
}

// 🖼 RENDER TASKS
function renderTasks() {
  let todo = document.getElementById("todo");
  let doing = document.getElementById("doing");
  let done = document.getElementById("done");

  todo.innerHTML = "";
  doing.innerHTML = "";
  done.innerHTML = "";

  tasks.forEach((task, index) => {

    let taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    taskDiv.setAttribute("draggable", true);
    taskDiv.ondragstart = (event) => drag(event, index);

    taskDiv.innerHTML = `<p>${task.text}</p>`;

    if (task.status === "todo") {
      todo.appendChild(taskDiv);
    } 
    else if (task.status === "doing") {
      doing.appendChild(taskDiv);
    } 
    else {
      done.appendChild(taskDiv);
    }
  });
}

renderTasks();