const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click" , () => {
    const taskText = input.value.trim();
    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.textContent = taskText;

    li.addEventListener("click",() => {
        li.classList.toggle("done");
    });

    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-danger btn-sm";
    delBtn.textContent = "Delete";

    delBtn.addEventListener("click",(e) =>{
        e.stopPropagation();
        li.remove();
    });

    li.appendChild(delBtn);

    taskList.appendChild(li);
    input.value = "";
});