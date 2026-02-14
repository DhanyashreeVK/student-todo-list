document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');
    const addBtn = document.getElementById('addBtn');

    // Rainbow colors
    const colors = ['#ff6b6b','#ffb56b','#f3ff6b','#6bff95','#6bd4ff','#6b8cff','#d56bff','#ff6bc3'];

    // Default student tasks
    const defaultTasks = [
        { text: "Finish Math Homework", completed: false },
        { text: "Read 20 pages of Literature", completed: false },
        { text: "Prepare Science Project", completed: false },
        { text: "Practice Piano for 30 min", completed: false },
        { text: "Review Class Notes", completed: false }
    ];

    // Load tasks from localStorage or use default
    let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    if(tasks.length === 0) {
        tasks = defaultTasks;
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    tasks.forEach((task, index) => addTaskToDOM(task.text, task.completed, index));

    // Add task on button click
    addBtn.addEventListener('click', addTask);

    // Add task on Enter key
    taskInput.addEventListener('keyup', function(event) {
        if(event.key === 'Enter') addTask();
    });

    function addTask() {
        let taskValue = taskInput.value.trim();
        if(taskValue === '') return;

        tasks.push({ text: taskValue, completed: false });
        localStorage.setItem('tasks', JSON.stringify(tasks));
        addTaskToDOM(taskValue, false, tasks.length - 1);
        taskInput.value = '';
    }

    function addTaskToDOM(taskValue, completed, index) {
        let li = document.createElement('li');
        li.textContent = taskValue;
        li.style.background = colors[index % colors.length];
        if(completed) li.classList.add('completed');

        // Toggle completion
        li.addEventListener('click', function(e) {
            if(e.target.classList.contains('delete-btn')) return;
            li.classList.toggle('completed');
            updateTasksInStorage();
        });

        // Delete button
        let deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.onclick = function(e) {
            e.stopPropagation();
            li.style.animation = 'fadeOut 0.3s forwards';
            setTimeout(() => {
                li.remove();
                updateTasksInStorage();
            }, 300);
        }

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    }

    function updateTasksInStorage() {
        let updatedTasks = [];
        taskList.querySelectorAll('li').forEach(li => {
            updatedTasks.push({ 
                text: li.firstChild.textContent, 
                completed: li.classList.contains('completed') 
            });
        });
        tasks = updatedTasks;
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
});
