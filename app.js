// Add a new task
function addTask() {
    const taskInput = document.querySelector("#taskInput");
    const taskList = document.querySelector("#taskList");

    // Prevent empty input
    if (taskInput.value.trim() === "") {
        alert("Please Enter a task!");
        return;
    }

    // Create li element
    const li = document.createElement("li");
    li.textContent = taskInput.value;

    // Mark task complete on click
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
        saveTask();
    });

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => {
        li.remove();
        saveTask();
    };

    // Append delete button to li
    li.appendChild(deleteBtn);

    // Append li to task list
    taskList.appendChild(li);

    // Clear input box
    taskInput.value = "";

    // Save task
    saveTask();
}

// Save tasks to localStorage
function saveTask() {
    const tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.childNodes[0].textContent, // only task text, not "X"
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("task", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem("task")) || [];
    const taskList = document.querySelector("#taskList");

    savedTasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task.text;

        if (task.completed) {
            li.classList.add("completed");
        }

        li.addEventListener("click", () => {
            li.classList.toggle("completed");
            saveTask();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => {
            li.remove();
            saveTask();
        };

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// Run loadTasks when page loads
window.onload = loadTasks;
