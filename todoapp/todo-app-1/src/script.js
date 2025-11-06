// This file contains the JavaScript code for the To-Do application.

$(document).ready(function() {
    const taskList = $('#task-list');
    const taskModal = $('#task-modal');
    const taskTitleInput = $('#task-title');
    const taskDescriptionInput = $('#task-description');
    const saveButton = $('#save-task');
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let editIndex = null;

    function renderTasks() {
        taskList.empty();
        tasks.forEach((task, index) => {
            const taskBox = $(`
                <div class="task-box" data-index="${index}">
                    <h5>${task.title}</h5>
                    <p>${task.description}</p>
                    <input type="checkbox" class="task-checkbox" ${task.done ? 'checked' : ''}>
                    <button class="edit-task">Edit</button>
                    <button class="delete-task">Delete</button>
                </div>
            `);
            taskList.append(taskBox);
        });
    }

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }

    $('#new-task').click(function() {
        taskModal.show();
        taskTitleInput.val('');
        taskDescriptionInput.val('');
        editIndex = null;
    });

    saveButton.click(function() {
        const title = taskTitleInput.val();
        const description = taskDescriptionInput.val();
        
        if (editIndex !== null) {
            tasks[editIndex] = { title, description, done: false };
        } else {
            tasks.push({ title, description, done: false });
        }
        
        saveTasks();
        taskModal.hide();
    });

    taskList.on('click', '.delete-task', function() {
        const index = $(this).closest('.task-box').data('index');
        tasks.splice(index, 1);
        saveTasks();
    });

    taskList.on('click', '.edit-task', function() {
        editIndex = $(this).closest('.task-box').data('index');
        const task = tasks[editIndex];
        taskTitleInput.val(task.title);
        taskDescriptionInput.val(task.description);
        taskModal.show();
    });

    taskList.on('change', '.task-checkbox', function() {
        const index = $(this).closest('.task-box').data('index');
        tasks[index].done = this.checked;
        if (this.checked) {
            tasks.push(tasks.splice(index, 1)[0]);
        }
        saveTasks();
    });

    renderTasks();
});