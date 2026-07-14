function updateStats() {

    let tasks = document.querySelectorAll(".task");
    let completed = document.querySelectorAll(".task.done");

    document.getElementById("total").innerText = tasks.length;
    document.getElementById("completed").innerText = completed.length;
    document.getElementById("pending").innerText = tasks.length - completed.length;
}


function addTask() {

    let task = document.getElementById("task").value;
    let subject = document.getElementById("subject").value;
    let time = document.getElementById("time").value;

    if (task.trim() === "") {
        alert("Please enter task");
        return;
    }

    let list = document.getElementById("task-list");

    let item = document.createElement("div");
    item.className = "task";

    item.innerHTML = `
        <div>
            <h3>📚 ${task}</h3>
            <p>📖 Subject: ${subject}</p>
            <p>🕒 Time: ${time}</p>
        </div>

        <div>
            <button onclick="completeTask(this)">✅ Done</button>
            <button onclick="deleteTask(this)">🗑 Delete</button>
        </div>
    `;

    list.appendChild(item);

    document.getElementById("task").value = "";
    document.getElementById("time").value = "";

    updateStats();
}


function completeTask(button) {

    let task = button.parentElement.parentElement;

    task.classList.add("done");

    task.style.textDecoration = "line-through";
    task.style.opacity = "0.6";

    updateStats();
}


function deleteTask(button) {

    button.parentElement.parentElement.remove();

    updateStats();
}


updateStats();