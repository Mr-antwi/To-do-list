const listForm = document.querySelector(".listForm");
const taskNames = document.querySelector(".taskNames");
const taskListContainer = document.querySelector(".taskListContainer");
const tasks = document.querySelector(".tasks");


let taskBeingEdited = null;

listForm.addEventListener("submit", event => {
    event.preventDefault();

    const taskInput = taskNames.value.trim();
    if(!taskInput) return;

    if(taskBeingEdited){
        const taskEditText = taskBeingEdited.querySelector("span");
        taskEditText.textContent = taskInput;
        taskBeingEdited = null;
    }
    else{

        const taskList = document.createElement("li");
        taskList.classList.add("task");
        tasks.appendChild(taskList);

        const taskEditText = document.createElement("span");
        taskEditText.textContent = taskInput;
        taskList.appendChild(taskEditText);

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.classList.add("editBtn");
        editButton.innerHTML = `<i class="bi bi-pencil-square"></i>`;
        taskList.appendChild(editButton);
        editButton.addEventListener("click",() =>{
            taskNames.value = taskEditText.textContent;
            taskBeingEdited = taskList;
            taskNames.focus();
        })

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.classList.add("deleteBtn");
        deleteButton.innerHTML = `<i class="bi bi-trash3-fill"></i>`;
        taskList.appendChild(deleteButton);
        deleteButton.addEventListener("click", () => {
            taskList.remove();
        })
    }

    taskNames.value = "";
    taskListContainer.style.display = "block";
})