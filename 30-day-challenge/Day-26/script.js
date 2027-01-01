const taskForm = 
document.getElementById("task-form");

const taskInput = 
document.getElementById("task-input");

const taskList =
document.getElementById("task-list");

const taskCount = 
document.getElementById("task-count");

const errorMessage = 
document.getElementById("error-message");

let tasks = [];

function updateTaskCount() {
    const remainingTasksc =
    tasks.filter(task => !
    task.completed).length;

    taskCount.textContent = `Tasks remaining: ${remainingTask}`;
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li =
        document.createElement("li");

        const taskText = 
        document.createElement("span");
        taskText.textContent = task.text;

        if (task.completed) {
            taskText.style.textDecoration
            = "line-through";
            taskText.style.color = "gray";
        }

        const completeButton = 
        document.createElement("button");
        completeButton.textContent = 
        "Complete";

        const deleteButton = 
        document.createElement("button");
        deleteButton.textContent = 
        "Delete";

        li.appendChild(taskText);
        li.appendChild(completeButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

        completeButton.addEventListener("click",
             function() {
                tasks[index].completed = !
                tasks[index].completed;

                renderTasks();
             });


        deleteButton.addEventListener("click"
            , function() {
                tasks.splice(index, 1);

                renderTasks();
            });     


     });

    updateTaskCount();
}

function addTask(taskText) {
    if (taskText === "") {
        errorMessage.textContent = 
        "Please enter a task!";
        return;
    }

    tasks.push({
        text:taskText,
        completed: false
    });

    errorMessage.textContent = "";

    renderTasks();
}

taskForm.addEventListener("submit" 
   , function(event) {
        event.preventDefault();

        const taskText = 
        taskInput.value.trim();

        addTask(taskText);

        taskInput.value = "";
    }
)