/* =========================================
   TRACKER.JS: Daily Fitness Tracker (Todo)
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    
    const filterAll = document.getElementById('filter-all');
    const filterActive = document.getElementById('filter-active');
    const filterCompleted = document.getElementById('filter-completed');

    let todos = JSON.parse(localStorage.getItem('fitnessTodos')) || [];
    let currentFilter = 'all'; // all, active, completed

    if (todoForm && todoList) {
        
        function saveTodos() {
            localStorage.setItem('fitnessTodos', JSON.stringify(todos));
        }

        function renderTodos() {
            todoList.innerHTML = '';
            
            let filteredTodos = todos;
            if (currentFilter === 'active') {
                filteredTodos = todos.filter(t => !t.completed);
            } else if (currentFilter === 'completed') {
                filteredTodos = todos.filter(t => t.completed);
            }

            if (filteredTodos.length === 0) {
                todoList.innerHTML = `<p style="color:var(--text-secondary); text-align:center; padding: 20px;">No tasks found.</p>`;
                return;
            }

            filteredTodos.forEach(todo => {
                const item = document.createElement('div');
                item.className = `todo-item ${todo.completed ? 'completed' : ''}`;
                
                // Content
                const textDiv = document.createElement('div');
                textDiv.style.flexGrow = '1';
                textDiv.style.cursor = 'pointer';
                textDiv.innerText = todo.text;
                textDiv.addEventListener('click', () => toggleTodo(todo.id));

                // Actions
                const actionsDiv = document.createElement('div');
                actionsDiv.className = 'todo-actions';
                
                const toggleBtn = document.createElement('button');
                toggleBtn.innerHTML = todo.completed ? '<i class="fa-solid fa-rotate-left"></i>' : '<i class="fa-solid fa-check"></i>';
                toggleBtn.title = todo.completed ? 'Mark as active' : 'Mark as completed';
                toggleBtn.addEventListener('click', () => toggleTodo(todo.id));

                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'delete-btn';
                deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
                deleteBtn.title = 'Delete task';
                deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

                actionsDiv.appendChild(toggleBtn);
                actionsDiv.appendChild(deleteBtn);

                item.appendChild(textDiv);
                item.appendChild(actionsDiv);
                
                todoList.appendChild(item);
            });
        }

        function addTodo(text) {
            const newTodo = {
                id: Date.now().toString(),
                text: text,
                completed: false
            };
            todos.push(newTodo);
            saveTodos();
            renderTodos();
        }

        function toggleTodo(id) {
            todos = todos.map(todo => {
                if (todo.id === id) {
                    return { ...todo, completed: !todo.completed };
                }
                return todo;
            });
            saveTodos();
            renderTodos();
        }

        function deleteTodo(id) {
            todos = todos.filter(todo => todo.id !== id);
            saveTodos();
            renderTodos();
        }

        todoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = todoInput.value.trim();
            if (text) {
                addTodo(text);
                todoInput.value = '';
            }
        });

        // Filter events
        function setFilterStyles() {
            [filterAll, filterActive, filterCompleted].forEach(btn => {
                btn.style.borderColor = 'var(--border-color)';
                btn.style.color = 'var(--text-secondary)';
            });

            if (currentFilter === 'all') {
                filterAll.style.borderColor = 'var(--accent-primary)';
                filterAll.style.color = 'var(--accent-primary)';
            } else if (currentFilter === 'active') {
                filterActive.style.borderColor = 'var(--accent-primary)';
                filterActive.style.color = 'var(--accent-primary)';
            } else if (currentFilter === 'completed') {
                filterCompleted.style.borderColor = 'var(--accent-primary)';
                filterCompleted.style.color = 'var(--accent-primary)';
            }
        }

        filterAll.addEventListener('click', () => {
            currentFilter = 'all';
            setFilterStyles();
            renderTodos();
        });

        filterActive.addEventListener('click', () => {
            currentFilter = 'active';
            setFilterStyles();
            renderTodos();
        });

        filterCompleted.addEventListener('click', () => {
            currentFilter = 'completed';
            setFilterStyles();
            renderTodos();
        });

        // Initial render
        setFilterStyles();
        renderTodos();
    }
});
