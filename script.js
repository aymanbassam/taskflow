const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const pendingTasks = document.querySelector("#pending-tasks");
const completedTasks = document.querySelector("#completed-tasks");

const createTask = (taskText) => {
  const taskItem = document.createElement("li");
  const taskTitle = document.createElement("span");
  const completeButton = document.createElement("button");
  const deleteButton = document.createElement("button");

  taskTitle.textContent = taskText;

  completeButton.textContent = "تم";
  completeButton.type = "button";
  completeButton.classList.add("complete-button");

  deleteButton.textContent = "حذف";
  deleteButton.type = "button";
  deleteButton.classList.add("delete-button");

  taskItem.append(taskTitle, completeButton, deleteButton);

  completeButton.addEventListener("click", () => {
    completedTasks.append(taskItem);
    completeButton.remove();
  });

  deleteButton.addEventListener("click", () => {
    taskItem.remove();
  });

  return taskItem;
};

const addTask = (event) => {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  if (!taskText) return;

  const taskItem = createTask(taskText);

  pendingTasks.append(taskItem);

  taskInput.value = "";
  taskInput.focus();
};

taskForm.addEventListener("submit", addTask);