// Array to store todo items
let todoList = [];

// Validate form before adding a todo
function validateForm() {
    const todoInput = document.getElementById('todo-input').value.trim();
    const dateInput = document.getElementById('date-input').value.trim();

    // Check if both fields are filled
    if (todoInput === '' || dateInput === '') {
        alert('Please fill in both fields.');
        return;
    }

    // Add the todo item to the list
    addTodo(todoInput, dateInput);

    // Clear the input fields after adding
    document.getElementById('todo-input').value = '';
    document.getElementById('date-input').value = '';
}

// Add new todo
function addTodo(todo, date) {
    const todoItem = { task: todo, date: date };
    todoList.push(todoItem);
    displayTodos();
}

// Display todos in a table format
function displayTodos() {
    const todoListElement = document.getElementById('todo-list');
    todoListElement.innerHTML = '';

    if (todoList.length === 0) {
        todoListElement.innerHTML = '<p class="text-gray-500">No todos added yet.</p>';
        return;
    }

    // Create table
    const table = document.createElement('table');
    table.classList.add('table-auto', 'border-collapse', 'w-full', 'border', 'border-gray-300');

    // Create table header
    const thead = document.createElement('thead');
    thead.innerHTML = `
        <tr class="bg-gray-200">
            <th class="border border-gray-300 px-4 py-2">#</th>
            <th class="border border-gray-300 px-4 py-2">Task</th>
            <th class="border border-gray-300 px-4 py-2">Date</th>
            <th class="border border-gray-300 px-4 py-2">Action</th>
        </tr>
    `;
    table.appendChild(thead);

    // Create table body
    const tbody = document.createElement('tbody');
    todoList.forEach((item, index) => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td class="border border-gray-300 px-4 py-2 text-center">${index + 1}</td>
            <td class="border border-gray-300 px-4 py-2">${item.task}</td>
            <td class="border border-gray-300 px-4 py-2 text-center">${item.date}</td>
            <td class="border border-gray-300 px-4 py-2 text-center">
                <button class="bg-red-500 text-white px-2 py-1 rounded" onclick="deleteTodo(${index})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    todoListElement.appendChild(table);
}

// Delete specific todo
function deleteTodo(index) {
    todoList.splice(index, 1);
    displayTodos();
}

// Delete all todos
function clearTodos() {
    todoList = [];
    displayTodos();
}