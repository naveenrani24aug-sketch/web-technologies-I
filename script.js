let form = document.getElementById("taskForm");
let title = document.getElementById("title");
let desc = document.getElementById("desc");
let status = document.getElementById("status");
let dueDate = document.getElementById("dueDate");
let taskList = document.getElementById("taskList");
let error = document.getElementById("error");

// ADD TASK
form.addEventListener("submit", function(e) {
    e.preventDefault();

    let taskTitle = title.value.trim();
    let taskStatus = status.value;
    let taskDueDate = dueDate.value;

    if (taskTitle === "") {
        error.textContent = "Task title is required.";
        return;
    }

    error.textContent = "";

    let taskDiv = document.createElement("div");
    taskDiv.className = "task";

    taskDiv.innerHTML = `
        <div>
            <strong>${taskTitle}</strong>
            <p class="meta">${taskStatus} • Due: ${taskDueDate || "N/A"}</p>
        </div>
        <button class="btn delete">Delete</button>
    `;

    // DELETE
    taskDiv.querySelector("button").addEventListener("click", function() {
        taskDiv.remove();
    });

    taskList.appendChild(taskDiv);

    // CLEAR ALL INPUTS (FIXED BUG ✅)
    title.value = "";
    desc.value = "";
    dueDate.value = "";
});

// DELETE DEFAULT TASKS
document.querySelectorAll(".delete").forEach(btn => {
    btn.addEventListener("click", function() {
        btn.parentElement.remove();
    });
});