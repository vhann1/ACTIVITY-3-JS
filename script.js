const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-task-button');
const prioritySelect = document.getElementById('priority-select');
const columns = document.querySelectorAll('.column');
const clearBtn = document.getElementById("clear-button");
const search = document.getElementById("search-input");


function createTask(text, priority) {
  const task = document.createElement('div');
  task.textContent = text;
  task.className = `task ${priority}`;
  task.draggable = true;

  task.ondragstart = () => task.classList.add('dragging');
  task.ondragend = () => task.classList.remove('dragging');
  task.ondblclick = () => {
    task.contentEditable = true;
    task.focus();
  };
  task.onkeydown = e => {
    if (e.key === "Enter") {
      e.preventDefault();
      task.contentEditable = false;
    }
  };
  return task;
}

addTaskButton.onclick = () => {
  const text = taskInput.value.trim();
  const priority = prioritySelect.value;
  if (text) {
    document.getElementById('todo').appendChild(createTask(text, priority));
    taskInput.value = '';
  }
};

taskInput.onkeydown = e => {
  if (e.key === "Enter") addTaskButton.click();
};

columns.forEach(col => {
  col.ondragover = e => {
    e.preventDefault();
    const dragging = document.querySelector('.dragging');
    if (dragging) col.appendChild(dragging);
  };
});

search.oninput = () => {
  const q = search.value.toLowerCase();
  document.querySelectorAll(".task").forEach(task => {
    task.style.display = task.textContent.toLowerCase().includes(q) ? "" : "none";
  });
};

clearBtn.onclick = () => {
  search.value = "";
  document.querySelectorAll(".task").forEach(task => task.style.display = "");
};