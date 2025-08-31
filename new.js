
        // Task storage
        let tasks = [];
        let lists = ['personal', 'work', 'shopping', 'health'];
        let taskIdCounter = 1;

        // Initialize the app
        document.addEventListener('DOMContentLoaded', function() {
            setDefaultDate();
            renderAllLists();
        });

        // Set today's date as default
        function setDefaultDate() {
            const today = new Date();
            const dateString = today.toISOString().split('T')[0];
            document.getElementById('taskDate').value = dateString;
        }

        // Add new task
        function addTask() {
            const taskInput = document.getElementById('taskInput');
            const taskDate = document.getElementById('taskDate');
            const taskTime = document.getElementById('taskTime');
            const taskList = document.getElementById('taskList');

            const text = taskInput.value.trim();
            if (!text) {
                alert('Please enter a task!');
                return;
            }

            const task = {
                id: taskIdCounter++,
                text: text,
                date: taskDate.value,
                time: taskTime.value,
                list: taskList.value,
                completed: false
            };

            tasks.push(task);
            
            // Clear inputs
            taskInput.value = '';
            taskTime.value = '';
            
            renderAllLists();
        }

        // Create new list
        function createNewList() {
            const newListInput = document.getElementById('newListInput');
            const listName = newListInput.value.trim().toLowerCase();
            
            if (!listName) {
                alert('Please enter a list name!');
                return;
            }
            
            if (lists.includes(listName)) {
                alert('List already exists!');
                return;
            }

            lists.push(listName);
            updateListOptions();
            newListInput.value = '';
            renderAllLists();
        }

        // Update list options in select dropdown
        function updateListOptions() {
            const select = document.getElementById('taskList');
            select.innerHTML = '';
            lists.forEach(list => {
                const option = document.createElement('option');
                option.value = list;
                option.textContent = list.charAt(0).toUpperCase() + list.slice(1);
                select.appendChild(option);
            });
        }

        // Toggle task completion
        function toggleTask(taskId) {
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = !task.completed;
                renderAllLists();
            }
        }

        // Edit task
        function editTask(taskId) {
            const editForm = document.getElementById(`edit-${taskId}`);
            editForm.classList.add('active');
        }

        // Save edited task
        function saveTask(taskId) {
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                task.text = document.getElementById(`edit-text-${taskId}`).value;
                task.date = document.getElementById(`edit-date-${taskId}`).value;
                task.time = document.getElementById(`edit-time-${taskId}`).value;
                task.list = document.getElementById(`edit-list-${taskId}`).value;
                renderAllLists();
            }
        }

        // Cancel edit
        function cancelEdit(taskId) {
            const editForm = document.getElementById(`edit-${taskId}`);
            editForm.classList.remove('active');
        }

        // Delete task
        function deleteTask(taskId) {
            if (confirm('Are you sure you want to delete this task?')) {
                tasks = tasks.filter(t => t.id !== taskId);
                renderAllLists();
            }
        }

        // Format datetime for display
        function formatDateTime(date, time) {
            if (!date) return '';
            const dateObj = new Date(date + 'T00:00:00');
            const dateStr = dateObj.toLocaleDateString();
            return time ? `${dateStr} at ${time}` : dateStr;
        }

        // Render all task lists
        function renderAllLists() {
            const container = document.getElementById('listsContainer');
            container.innerHTML = '';

            lists.forEach(listName => {
                const listTasks = tasks.filter(task => task.list === listName);
                const completedCount = listTasks.filter(task => task.completed).length;
                
                const listSection = document.createElement('div');
                listSection.className = 'list-section';
                
                listSection.innerHTML = `
                    <div class="list-header">
                        <h3 class="list-title">${listName.charAt(0).toUpperCase() + listName.slice(1)}</h3>
                        <span class="task-count">${completedCount}/${listTasks.length} completed</span>
                    </div>
                    <ul class="tasks-list">
                        ${listTasks.length === 0 ? '<li class="empty-state">No tasks yet. Add one above!</li>' : 
                          listTasks.map(task => `
                            <li class="task-item ${task.completed ? 'completed' : ''}">
                                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} 
                                       onchange="toggleTask(${task.id})">
                                <div class="task-content">
                                    <div class="task-text">${task.text}</div>
                                    <div class="task-datetime">${formatDateTime(task.date, task.time)}</div>
                                </div>
                                <span class="task-list-name">${listName}</span>
                                <div class="task-actions">
                                    <button class="btn btn-sm btn-edit" onclick="editTask(${task.id})">Edit</button>
                                    <button class="btn btn-sm btn-delete" onclick="deleteTask(${task.id})">Delete</button>
                                </div>
                                <div class="edit-form" id="edit-${task.id}">
                                    <input type="text" id="edit-text-${task.id}" value="${task.text}">
                                    <input type="date" id="edit-date-${task.id}" value="${task.date}">
                                    <input type="time" id="edit-time-${task.id}" value="${task.time}">
         <select id="edit-list-${task.id}">
                                        ${lists.map(list => `<option value="${list}" ${list === task.list ? 'selected' : ''}>${list.charAt(0).toUpperCase() + list.slice(1)}</option>`).join('')}
                                    </select>
                                    <button class="btn btn-sm btn-save" onclick="saveTask(${task.id})">Save</button>
                                    <button class="btn btn-sm btn-cancel" onclick="cancelEdit(${task.id})">Cancel</button>
                                </div>
                            </li>
                          `).join('')}
                    </ul>
                `;
                
                container.appendChild(listSection);
            });

            updateListOptions();
        }

        // Allow adding tasks with Enter key
        document.getElementById('taskInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTask();
            }
        });

        // Allow creating lists with Enter key
        document.getElementById('newListInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                createNewList();
            }
        });
    