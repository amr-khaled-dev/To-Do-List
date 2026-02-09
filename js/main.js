let inputTask = document.getElementById("taskInput");
let addBtn = document.getElementById("addTaskBtn");
let tasksList = document.getElementById("tasksList");
let clearTask = document.getElementById("clearTasksBtn");
let filters = document.querySelectorAll('input[name="filter"]');
let counter = document.getElementById("counter");
let errorMsg = document.getElementById("errorMsg");
let undoToast = document.getElementById("undoToast");
let undoBtn = document.getElementById("undoBtn");
let deletedTask = null;
let deleteTimeout = null;
let errorTimeout = null;

//Add new task function
function addTask() {
    let taskValue = inputTask.value.trim();
    if (taskValue === "") {
        showError("Write a task first");
        inputTask.focus();
        return;
    }
    if (isTaskExist(taskValue)) {
        showError("❗ Task already exists");
        inputTask.value = "";
        inputTask.focus();
        return;
    }
    let newTask = document.createElement("li");
    let taskText = document.createElement("span")
    taskText.className = "taskText";
    taskText.innerText = inputTask.value;
    let remove = document.createElement("span");
    remove.innerHTML = "\u00d7";
    remove.classList.add("remove");
    newTask.append(taskText, remove);
    newTask.classList.add("add-anim");
    tasksList.appendChild(newTask);
    setTimeout(() => {
        newTask.classList.add("show");
    }, 50);
    inputTask.value = "";
    inputTask.focus();
    updateCounter();
    saveData();
};

//Add new task by click on enter key or add button
addBtn.addEventListener("click", addTask);
inputTask.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

//Mark the task as done or not, or remove it
tasksList.addEventListener("click", function (e) {    //Delegation Event
    if (e.target.classList.contains("remove")) {
        let taskItem = e.target.closest("li");
        taskItem.classList.remove("add-anim", "show");
        taskItem.classList.add("remove-anim");
        deletedTask = taskItem;
        let nextSibling = taskItem.nextSibling;
        setTimeout(() => {
            taskItem.remove();
            updateCounter();
            saveData();
        }, 500);
        showUndoToast(taskItem, nextSibling);
        return;
    }
    let taskItem = e.target.closest("li")
    if (taskItem) {
        taskItem.classList.toggle("checked");
        updateCounter()
        saveData();
    }
});

//clear all task list with button click
clearTask.addEventListener("click", function () {
    tasksList.innerHTML = "";
    inputTask.focus();
    updateCounter()
    saveData();
});

//filters tasks according to it's status
filters.forEach(filter => {
    filter.addEventListener("change", function () {
        let filterValue = this.value;
        let tasks = document.querySelectorAll("#tasksList li")
        tasks.forEach(task => {
            switch (filterValue) {
                case "all":
                    task.style.display = "block";
                    break;
                case "completed":
                    task.style.display = task.classList.contains("checked") ? "block" : "none";
                    break;
                case "uncompleted":
                    task.style.display = !task.classList.contains("checked") ? "block" : "none";
                    break;
            }
        })
    })
});

//make counter updated after any change in tasks
function updateCounter() {
    let allTasks = document.querySelectorAll("#tasksList li");
    let completedTasks = document.querySelectorAll("#tasksList li.checked");
    let total = allTasks.length;
    let remaining = total - completedTasks.length;
    counter.innerHTML = `Total: ${total} | Remaining: ${remaining}`;
};

//prevent entering an existing task again
function isTaskExist(taskText) {
    let tasks = document.querySelectorAll("#tasksList li .taskText")
    taskText = taskText.trim().toLowerCase();
    for (let task of tasks) {
        if (task.innerText.trim().toLowerCase() === taskText) {
            return true;
        }
    }
    return false;
}

//show error massege for a specific time
function showError(massege, duration = 3000) {
    errorMsg.innerText = massege;
    errorMsg.classList.add("show");
    clearTimeout(errorTimeout);
    errorTimeout = setTimeout(() => {
        errorMsg.classList.remove("show");
    }, duration);
}

//undelete task
function showUndoToast(task, nextSibling) {
    undoToast.classList.add("show");
    clearTimeout(deleteTimeout);
    deleteTimeout = setTimeout(() => {
        undoToast.classList.remove("show");
        deletedTask = null;
        saveData();
        updateCounter();
    }, 4000);
    undoBtn.onclick = function () {
        clearTimeout(deleteTimeout);
        undoToast.classList.remove("show");
        if (nextSibling) {
            tasksList.insertBefore(task, nextSibling);
        } else {
            tasksList.appendChild(task);
        }
        task.classList.remove("remove-anim");
        updateCounter();
        saveData();
        deletedTask = null;
    };
}

function saveData() {
    localStorage.setItem("tasks", tasksList.innerHTML);
};

function showTask() {
    tasksList.innerHTML = localStorage.getItem("tasks");
};
showTask();
updateCounter()