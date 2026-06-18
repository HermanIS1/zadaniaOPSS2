let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentIndex = -1;

const taskName = document.getElementById("taskName");
const taskDesc = document.getElementById("taskDesc");
const taskList = document.getElementById("taskList");

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
  taskList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    const div = document.createElement("div");

    div.classList.add("task");

    div.innerHTML = `
            <h4>${tasks[i].name}</h4>

            <p>${tasks[i].desc}</p>

            <small>
                Ostatnia modyfikacja:
                ${tasks[i].modified}
            </small>

            <br><br>

            <button
                class="btn btn-warning"
                onclick="editTask(${i})">
                Edytuj
            </button>

            <button
                class="btn btn-danger"
                onclick="deleteTask(${i})">
                Usuń
            </button>
        `;

    taskList.appendChild(div);
  }
}

document.getElementById("addBtn").addEventListener("click", function () {
  const name = taskName.value.trim();
  const desc = taskDesc.value.trim();

  if (name === "") {
    alert("Podaj nazwę zadania");
    return;
  }

  const task = {
    name: name,
    desc: desc,
    modified: new Date().toLocaleString(),
  };

  tasks.push(task);

  saveTasks();
  displayTasks();

  taskName.value = "";
  taskDesc.value = "";
});

function deleteTask(index) {
  tasks.splice(index, 1);

  saveTasks();
  displayTasks();
}

function editTask(index) {
  currentIndex = index;

  document.getElementById("editName").value = tasks[index].name;

  document.getElementById("editDesc").value = tasks[index].desc;

  const modal = new bootstrap.Modal(document.getElementById("editModal"));

  modal.show();
}

document.getElementById("saveEdit").addEventListener("click", function () {
  tasks[currentIndex].name = document.getElementById("editName").value;

  tasks[currentIndex].desc = document.getElementById("editDesc").value;

  tasks[currentIndex].modified = new Date().toLocaleString();

  saveTasks();
  displayTasks();

  bootstrap.Modal.getInstance(document.getElementById("editModal")).hide();
});

displayTasks();
