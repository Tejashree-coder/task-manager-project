const apiURL = 'http://localhost:3000/tasks';
const taskList = document.getElementById('taskList');
const taskForm = document.getElementById('taskForm');
const filterStatus = document.getElementById('filterStatus');

let editingTaskId = null;

// Load all tasks
function loadTasks() {
  fetch(apiURL)
    .then(res => res.json())
    .then(data => {
      taskList.innerHTML = '';
      const selectedFilter = filterStatus.value;

      data.forEach(task => {
        if (selectedFilter !== 'All' && task.status !== selectedFilter) return;

        const li = document.createElement('li');
        li.innerHTML = `
          <strong>${task.title}</strong> - ${task.description} [${task.status}]
          <button onclick="editTask(${task.id}, \`${task.title}\`, \`${task.description}\`, '${task.status}')">Edit</button>
          <button onclick="deleteTask(${task.id})">Delete</button>
        `;
        taskList.appendChild(li);
      });
    });
}

// Delete task
function deleteTask(id) {
  fetch(`${apiURL}/${id}`, { method: 'DELETE' })
    .then(() => loadTasks());
}

// Edit task
function editTask(id, title, description, status) {
  document.getElementById('title').value = title;
  document.getElementById('description').value = description;
  document.getElementById('status').value = status;
  editingTaskId = id;
  taskForm.querySelector('button').textContent = 'Update Task';
}

// Add or Update task
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const taskData = {
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    status: document.getElementById('status').value
  };

  if (editingTaskId) {
    fetch(`${apiURL}/${editingTaskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(taskData)
    })
    .then(res => res.json())
    .then(() => {
      taskForm.reset();
      editingTaskId = null;
      taskForm.querySelector('button').textContent = 'Add Task';
      loadTasks();
    });
  } else {
    fetch(apiURL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(taskData)
    })
    .then(res => res.json())
    .then(() => {
      taskForm.reset();
      loadTasks();
    });
  }
});

// Filter tasks
filterStatus.addEventListener('change', loadTasks);

// Initial load
loadTasks();
