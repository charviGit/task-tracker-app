const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");


addBtn.addEventListener("click", function () {

    const taskText = taskInput.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskText;
    li.addEventListener("click", function () {
    li.classList.toggle("completed");
});


    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";

    deleteBtn.addEventListener("click", function () {
        taskList.removeChild(li);
        taskCount.textContent = "Total Tasks: " + taskList.children.length;

    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    
    taskCount.textContent = "Total Tasks: " + taskList.children.length;

    taskInput.value = "";
});
    taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addBtn.click();
    }
});
