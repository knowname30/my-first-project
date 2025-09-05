// To-Do App Logic

document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskinput');
    const taskList = document.getElementById('tasklist');

    // Load tasks from localStorage
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    renderTasks();

    // Add task on button click
    window.addtask = function() {
        const task = taskInput.value.trim();
        if (task) {
            tasks.push(task);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            taskInput.value = '';
            renderTasks();
        }
    };

    // Delete task
    window.deletetask = function(index) {
        tasks.splice(index, 1);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    };

    // Render tasks
    function renderTasks() {
        taskList.innerHTML = '';
        tasks.forEach((task, idx) => {
            const li = document.createElement('li');
            li.className = 'task-item';
            li.innerHTML = `
                <span class="task-text">${task}</span>
                <button class="delete-btn" onclick="deletetask(${idx})">Delete</button>
            `;
            taskList.appendChild(li);
        });
    }

    // Add task on Enter key
    taskInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            window.addtask();
        }
    });
});
