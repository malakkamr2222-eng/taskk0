var taskInput = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var taskList = document.getElementById("taskList");
var tasksCount = document.getElementById("tasksCount");
var completedCount = document.getElementById("completedCount");

var tasks = 0;
var completed = 0;

function addTask() {
  var text = taskInput.value;

  if (text == "") {
    return;
  }

  var emptyMsg = document.getElementById("emptyMsg");
  if (emptyMsg) {
    emptyMsg.remove();
  }

  var li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";


  var span = document.createElement("span");
  span.innerText = text;
  span.style.cursor = "pointer";

  var deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-danger btn-sm";
  deleteBtn.innerText = "Delete";

  var done = false;


  span.addEventListener("click", function () {
    if (done == false) {
      done = true;
      span.style.textDecoration = "line-through";
      completed++;
    } else {
      done = false;
      span.style.textDecoration = "none";
      completed--;
    }
    completedCount.innerText = completed;
  });

  deleteBtn.addEventListener("click", function () {
    li.remove();
    tasks--;

    if (done == true) {
      completed--;
    }

    tasksCount.innerText = tasks;
    completedCount.innerText = completed;

    if (tasks == 0) {
      taskList.innerHTML =
        '<li id="emptyMsg" class="list-group-item text-center text-muted">No Tasks To Show</li>';
    }
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  tasks++;
  tasksCount.innerText = tasks;
  taskInput.value = "";
}


addBtn.addEventListener("click", addTask);


taskInput.addEventListener("keypress", function (e) {
  if (e.key == "Enter") {
    addTask();
  }
});

var deleteAllBtn = document.getElementById("deleteAllBtn");

deleteAllBtn.addEventListener("click", function () {
  taskList.innerHTML =
    '<li id="emptyMsg" class="list-group-item text-center text-muted">No Tasks To Show</li>';

  tasks = 0;
  completed = 0;
  tasksCount.innerText = tasks;
  completedCount.innerText = completed;
});