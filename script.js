const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

addBtn.addEventListener("click", addTask);

searchInput.addEventListener("keyup", () => {
    renderTasks(searchInput.value.toLowerCase());
});

document.getElementById("clearAll")
.addEventListener("click", clearAllTasks);

function addTask(){

    const text = taskInput.value.trim();

    if(text === ""){
        showToast("Enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        priority: priority.value,
        dueDate: dueDate.value,
        completed: false
    });

    saveTasks();

    taskInput.value = "";
    dueDate.value = "";

    renderTasks();

    showToast("Task Added ✅");
}

function renderTasks(search = ""){

    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task =>
        task.text.toLowerCase().includes(search)
    );

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className =
            task.completed
            ? "task completed"
            : "task";

        let priorityClass = "";

        if(task.priority === "High"){
            priorityClass = "priority-high";
        }
        else if(task.priority === "Medium"){
            priorityClass = "priority-medium";
        }
        else{
            priorityClass = "priority-low";
        }

        li.innerHTML = `
            <div class="task-left">

                <div class="task-name">
                    ${task.text}
                </div>

                <div class="task-details">

                    <span class="${priorityClass}">
                        ${task.priority}
                    </span>

                    |

                    📅
                    ${
                        task.dueDate
                        ? task.dueDate
                        : "No Due Date"
                    }

                </div>

            </div>

            <div class="task-actions">

                <button
                    class="complete-btn"
                    onclick="toggleTask(${task.id})">
                    ✓
                </button>

                <button
                    class="edit-btn"
                    onclick="editTask(${task.id})">
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

    updateStats();
}

function toggleTask(id){

    tasks = tasks.map(task => {

        if(task.id === id){
            task.completed =
            !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();

    showToast("Task Updated ✔");
}

function deleteTask(id){

    tasks = tasks.filter(
        task => task.id !== id
    );

    saveTasks();
    renderTasks();

    showToast("Task Deleted ❌");
}

function editTask(id){

    const task =
    tasks.find(task => task.id === id);

    const newText = prompt(
        "Edit Task",
        task.text
    );

    if(
        newText !== null &&
        newText.trim() !== ""
    ){
        task.text = newText.trim();

        saveTasks();
        renderTasks();

        showToast("Task Edited ✏");
    }
}

function clearAllTasks(){

    if(
        confirm(
            "Delete all tasks?"
        )
    ){

        tasks = [];

        saveTasks();
        renderTasks();

        showToast("All Tasks Cleared 🗑");
    }
}

function updateStats(){

    const total =
    tasks.length;

    const completed =
    tasks.filter(
        task => task.completed
    ).length;

    document.getElementById(
        "totalTasks"
    ).textContent = total;

    document.getElementById(
        "completedTasks"
    ).textContent = completed;

    let progress = 0;

    if(total > 0){
        progress =
        (completed / total) * 100;
    }

    document.getElementById(
        "progressBar"
    ).style.width =
    progress + "%";

    document.getElementById(
        "progressText"
    ).textContent =
    "Progress: " +
    Math.round(progress) +
    "%";
}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function showToast(message){

    const toast =
    document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove(
            "show"
        );

    }, 2500);
  }
