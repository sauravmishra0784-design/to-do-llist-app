const taskList = document.getElementById('task-list');
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');

const API_URL = 'http://localhost:3000/tasks';

function getTasks() {
    taskList.innerHTML = '';

    fetch(API_URL)
        .then(response => response.json())
        .then(tasks => {
            tasks.forEach(task => {
                const li = document.createElement('li');
                const taskTextSpan = document.createElement('span');
                taskTextSpan.textContent = task.text;

                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = 'Delete';
                deleteBtn.className = 'delete-btn';

                deleteBtn.addEventListener('click', () => {
                    deleteTask(task.id, li);
                });

                li.appendChild(taskTextSpan);
                li.appendChild(deleteBtn);
                taskList.appendChild(li);
            });
        })
        .catch(error => {
            console.error('Error loading tasks:', error);
            taskList.innerHTML = '<li>Could not load tasks. Is the server running?</li>';
        });
}

function addNewTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: taskText }),
    })
    .then(response => {
        if (response.ok) {
            taskInput.value = '';
            getTasks();
        } else {
            alert('Failed to add task.');
        }
    })
    .catch(error => console.error('Error adding task:', error));
}

function deleteTask(taskId, taskElement) {
    fetch(`${API_URL}/${taskId}`, {
        method: 'DELETE',
    })
    .then(response => {
        if (response.ok) {
            taskElement.remove();
        } else {
            alert('Failed to delete task.');
        }
    })
    .catch(error => console.error('Error deleting task:', error));
}

addTaskBtn.addEventListener('click', addNewTask);

taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addNewTask();
    }
});

getTasks();

