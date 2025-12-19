const apiUrl = 'http://localhost:3000/tasks';
let tasks = [];

function render() {
  const ul = document.getElementById('taskList');
  ul.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    li.innerHTML = `${t} 
      <button onclick="editTask(${i})">Edit</button>
      <button onclick="deleteTask(${i})">Delete</button>`;
    ul.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById('taskInput');
  tasks.push(input.value);
  input.value = '';
  render();
}

function editTask(i) {
  const updated = prompt('Edit task', tasks[i]);
  if (updated) {
    tasks[i] = updated;
    render();
  }
}

function deleteTask(i) {
  tasks.splice(i, 1);
  render();
}