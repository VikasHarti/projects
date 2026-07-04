/**
 * Thiranex SPA - Tasks (To-Do) View Component
 */
export const TodoView = {
  tasks: [],
  deletedTaskBackup: null,
  activeFilter: 'all',
  searchQuery: '',
  activeSort: 'created-desc',
  priorityMap: { high: 3, medium: 2, low: 1 },
  toastTimeout: null,

  template: () => `
    <section class="section todo-section" aria-labelledby="todo-heading">
      <h1 id="todo-heading" class="hero-gradient-text" style="font-size: 2.75rem; margin-bottom: 0.5rem;">Task Workspace</h1>
      <p class="section-lead">Master your workflow. Build, update, filter, and organize tasks with full local storage persistence.</p>
      
      <!-- Accessible live-region for screen readers -->
      <div id="todo-live-announcer" class="sr-only" aria-live="polite"></div>

      <div class="todo-dashboard">
        
        <!-- Left Side: Creator Form & Progress -->
        <aside class="todo-sidebar">
          
          <!-- Progress Card -->
          <div class="todo-card progress-container">
            <h2 class="todo-card-title">
              <svg aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15L15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12z"/>
              </svg>
              Task Progress
            </h2>
            <div class="progress-header">
              <span id="progress-text">0 of 0 tasks completed</span>
              <span id="progress-percentage">0%</span>
            </div>
            <div class="progress-track" aria-hidden="true">
              <div id="progress-fill" class="progress-fill" style="width: 0%;"></div>
            </div>
          </div>

          <!-- Creator Card -->
          <div class="todo-card">
            <h2 class="todo-card-title">
              <svg aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/>
              </svg>
              New Task
            </h2>
            <form id="todo-form" class="todo-form" novalidate>
              <div class="form-group">
                <label for="todo-title-input" class="form-label">Task Title</label>
                <input type="text" id="todo-title-input" class="form-input" placeholder="What needs to be done?" required autocomplete="off">
                <span id="todo-title-error" class="error-text" style="display: none; color: var(--error); font-size: 0.75rem; font-weight: 600; margin-top: 0.25rem;">Please enter a task title.</span>
              </div>
              
              <div class="form-group">
                <label for="todo-priority-input" class="form-label">Priority</label>
                <select id="todo-priority-input" class="form-select">
                  <option value="low">Low Priority</option>
                  <option value="medium" selected>Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
              </div>

              <div class="form-group">
                <label for="todo-date-input" class="form-label">Due Date (Optional)</label>
                <input type="date" id="todo-date-input" class="form-input">
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; margin-top: var(--space-xs);">
                Add Task
              </button>
            </form>
          </div>

        </aside>

        <!-- Right Side: Workspace & Filters -->
        <section class="todo-workspace" aria-label="Tasks List and Search Controls">
          
          <!-- Filters Toolbar -->
          <div class="todo-controls">
            <!-- Search -->
            <div class="search-input-wrapper">
              <svg class="search-icon" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.637 10.637Z"/>
              </svg>
              <input type="text" id="todo-search" class="search-input" placeholder="Search tasks..." aria-label="Search tasks by title">
            </div>

            <!-- Tabs and Sorts -->
            <div class="todo-controls-right">
              <!-- Filter Tabs -->
              <nav aria-label="Filter tasks">
                <ul id="todo-filter-tabs" class="todo-filter-tabs">
                  <li><button class="todo-filter-btn active" data-filter="all" aria-pressed="true" type="button">All</button></li>
                  <li><button class="todo-filter-btn" data-filter="active" aria-pressed="false" type="button">Active</button></li>
                  <li><button class="todo-filter-btn" data-filter="completed" aria-pressed="false" type="button">Completed</button></li>
                </ul>
              </nav>

              <!-- Sorting Selection -->
              <div class="sort-select-wrapper">
                <label for="todo-sort">Sort by</label>
                <select id="todo-sort" class="todo-sort-select">
                  <option value="created-desc">Newest First</option>
                  <option value="created-asc">Oldest First</option>
                  <option value="due-asc">Due Date (Soonest)</option>
                  <option value="due-desc">Due Date (Furthest)</option>
                  <option value="priority-desc">Priority (High to Low)</option>
                  <option value="priority-asc">Priority (Low to High)</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Dynamic Task List -->
          <ul id="todo-list" class="todo-list-container" aria-label="Tasks List">
            <!-- Populated via Javascript -->
          </ul>

        </section>

      </div>
    </section>

    <!-- Toast Notification Container -->
    <div id="todo-toast-container" class="todo-toast-container"></div>
  `,

  init: async function(router) {
    this.loadTasksFromStorage();
    this.renderTasks();
    this.setupEventListeners(router);
  },

  loadTasksFromStorage: function() {
    try {
      const data = localStorage.getItem('tasks');
      if (data) {
        this.tasks = JSON.parse(data);
      } else {
        this.tasks = [];
      }
    } catch (e) {
      console.warn('localStorage access failed:', e);
      this.tasks = [];
    }
  },

  saveTasksToStorage: function() {
    try {
      localStorage.setItem('tasks', JSON.stringify(this.tasks));
    } catch (e) {
      console.warn('localStorage write failed:', e);
    }
  },

  setupEventListeners: function(router) {
    const form = document.getElementById('todo-form');
    const titleInput = document.getElementById('todo-title-input');
    const searchInput = document.getElementById('todo-search');
    const filterTabs = document.getElementById('todo-filter-tabs');
    const sortSelect = document.getElementById('todo-sort');
    const todoList = document.getElementById('todo-list');

    if (form) {
      form.addEventListener('submit', (e) => this.handleAddTask(e, router));
    }

    if (titleInput) {
      titleInput.addEventListener('input', () => {
        const titleError = document.getElementById('todo-title-error');
        if (titleError) {
          titleInput.classList.remove('invalid');
          titleError.style.display = 'none';
        }
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.trim().toLowerCase();
        this.renderTasks();
      });
    }

    if (filterTabs) {
      filterTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.todo-filter-btn');
        if (!btn) return;

        filterTabs.querySelectorAll('.todo-filter-btn').forEach(button => {
          button.classList.remove('active');
          button.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        this.activeFilter = btn.dataset.filter;
        this.renderTasks();
        this.announceToScreenReader(`Filtering tasks by ${this.activeFilter}`);
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.activeSort = e.target.value;
        this.renderTasks();
      });
    }

    if (todoList) {
      // Event delegation inside list
      todoList.addEventListener('click', (e) => {
        const target = e.target;
        const todoItem = target.closest('.todo-item');
        if (!todoItem) return;

        const taskId = parseInt(todoItem.dataset.id);

        if (target.closest('.todo-checkbox-btn')) {
          this.toggleTaskCompletion(taskId);
        } else if (target.closest('.btn-delete')) {
          this.deleteTask(taskId);
        } else if (target.closest('.btn-edit')) {
          this.enableInlineEdit(todoItem, taskId);
        } else if (target.closest('.btn-save-edit')) {
          this.saveInlineEdit(todoItem, taskId);
        } else if (target.closest('.btn-cancel-edit')) {
          this.cancelInlineEdit(todoItem, taskId);
        }
      });
    }
  },

  handleAddTask: function(e, router) {
    e.preventDefault();
    const titleInput = document.getElementById('todo-title-input');
    const priorityInput = document.getElementById('todo-priority-input');
    const dateInput = document.getElementById('todo-date-input');
    const titleError = document.getElementById('todo-title-error');

    const title = titleInput.value.trim();
    if (!title) {
      titleInput.classList.add('invalid');
      if (titleError) titleError.style.display = 'block';
      titleInput.focus();
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      priority: priorityInput.value,
      dueDate: dateInput.value,
      completed: false,
      createdAt: Date.now()
    };

    this.tasks.push(newTask);
    this.saveTasksToStorage();
    this.renderTasks();

    // Reset Form
    titleInput.value = '';
    dateInput.value = '';
    priorityInput.value = 'medium';

    this.announceToScreenReader(`Task added: "${newTask.title}".`);
    titleInput.focus();
  },

  toggleTaskCompletion: function(id) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return;

    task.completed = !task.completed;
    this.saveTasksToStorage();
    this.renderTasks();

    this.announceToScreenReader(`Task "${task.title}" marked as ${task.completed ? 'completed' : 'incomplete'}.`);
  },

  deleteTask: function(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) return;

    const task = this.tasks[index];
    const todoItem = document.getElementById('todo-list').querySelector(`[data-id="${id}"]`);

    if (todoItem) {
      todoItem.classList.add('task-exiting');
      todoItem.addEventListener('animationend', () => {
        this.performDelete(index, task);
      }, { once: true });
    } else {
      this.performDelete(index, task);
    }
  },

  performDelete: function(index, task) {
    this.deletedTaskBackup = {
      task: { ...task },
      index
    };

    this.tasks.splice(index, 1);
    this.saveTasksToStorage();
    this.renderTasks();

    this.announceToScreenReader(`Task "${task.title}" deleted.`);
    this.showUndoToast(task.title);
  },

  showUndoToast: function(title) {
    const container = document.getElementById('todo-toast-container');
    if (!container) return;

    container.innerHTML = `
      <div class="todo-toast" role="alert" style="animation: slideIn 0.3s forwards;">
        <span>Deleted task "${title}"</span>
        <div style="display: flex; gap: var(--space-xs); align-items: center;">
          <button id="todo-undo-btn" class="btn-text-only" type="button" style="color: var(--primary); font-weight: 700; text-transform: uppercase; font-size: 0.8rem; padding: 4px 8px;">Undo</button>
          <button class="toast-close" id="todo-toast-close" aria-label="Close notification" type="button">&times;</button>
        </div>
      </div>
    `;

    const undoBtn = container.querySelector('#todo-undo-btn');
    const closeBtn = container.querySelector('#todo-toast-close');

    if (undoBtn) {
      undoBtn.addEventListener('click', () => this.undoDelete());
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.hideUndoToast());
    }

    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      this.hideUndoToast();
    }, 5000);
  },

  hideUndoToast: function() {
    const container = document.getElementById('todo-toast-container');
    if (container) {
      const toast = container.querySelector('.todo-toast');
      if (toast) {
        toast.style.animation = 'fadeOut 0.4s forwards';
        setTimeout(() => {
          container.innerHTML = '';
        }, 400);
      }
    }
  },

  undoDelete: function() {
    if (!this.deletedTaskBackup) return;

    const { task, index } = this.deletedTaskBackup;
    this.tasks.splice(index, 0, task);
    this.saveTasksToStorage();

    this.deletedTaskBackup = null;
    this.hideUndoToast();
    this.renderTasks();

    this.announceToScreenReader(`Restored task: "${task.title}".`);

    setTimeout(() => {
      const restored = document.getElementById('todo-list').querySelector(`[data-id="${task.id}"]`);
      restored?.querySelector('.todo-checkbox-btn')?.focus();
    }, 50);
  },

  enableInlineEdit: function(todoItem, id) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return;

    // Backup current innerHTML
    todoItem.dataset.originalContent = todoItem.innerHTML;
    todoItem.classList.add('editing');

    const formattedDate = task.dueDate || '';

    todoItem.innerHTML = `
      <div class="todo-edit-fields" style="display: flex; flex-direction: column; width: 100%; gap: var(--space-xs);">
        <input type="text" class="todo-edit-title-input form-input" value="${task.title}" aria-label="Edit task title" style="width: 100%;">
        <div style="display: flex; gap: var(--space-sm); align-items: center; width: 100%;">
          <select class="todo-edit-priority-select form-select" style="flex: 1;" aria-label="Edit priority">
            <option value="low" ${task.priority === 'low' ? 'selected' : ''}>Low Priority</option>
            <option value="medium" ${task.priority === 'medium' ? 'selected' : ''}>Medium Priority</option>
            <option value="high" ${task.priority === 'high' ? 'selected' : ''}>High Priority</option>
          </select>
          <input type="date" class="todo-edit-date-input form-input" style="flex: 1;" value="${formattedDate}" aria-label="Edit due date">
        </div>
        <div style="display: flex; gap: var(--space-sm); margin-top: 4px;">
          <button class="btn btn-primary btn-save-edit" style="padding: 6px 12px; font-size: 0.85rem;" type="button">Save</button>
          <button class="btn btn-secondary btn-cancel-edit" style="padding: 6px 12px; font-size: 0.85rem;" type="button">Cancel</button>
        </div>
      </div>
    `;

    const editInput = todoItem.querySelector('.todo-edit-title-input');
    editInput.focus();
    const len = editInput.value.length;
    editInput.setSelectionRange(len, len);

    this.announceToScreenReader(`Editing task "${task.title}".`);
  },

  saveInlineEdit: function(todoItem, id) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return;

    const titleInputEl = todoItem.querySelector('.todo-edit-title-input');
    const newTitle = titleInputEl.value.trim();

    if (!newTitle) {
      titleInputEl.focus();
      titleInputEl.setAttribute('aria-invalid', 'true');
      this.announceToScreenReader('Error: Task title cannot be blank.');
      return;
    }

    const prioritySelectEl = todoItem.querySelector('.todo-edit-priority-select');
    const dateInputEl = todoItem.querySelector('.todo-edit-date-input');

    task.title = newTitle;
    task.priority = prioritySelectEl.value;
    task.dueDate = dateInputEl.value;

    this.saveTasksToStorage();
    this.renderTasks();
    this.announceToScreenReader(`Task saved: "${task.title}".`);

    setTimeout(() => {
      const updatedItem = document.getElementById('todo-list').querySelector(`[data-id="${id}"]`);
      updatedItem?.querySelector('.btn-edit')?.focus();
    }, 50);
  },

  cancelInlineEdit: function(todoItem, id) {
    const originalContent = todoItem.dataset.originalContent;
    if (originalContent) {
      todoItem.innerHTML = originalContent;
      todoItem.classList.remove('editing');
      delete todoItem.dataset.originalContent;
    } else {
      this.renderTasks();
    }
    
    setTimeout(() => {
      todoItem.querySelector('.btn-edit')?.focus();
    }, 50);
    this.announceToScreenReader('Editing canceled.');
  },

  renderTasks: function() {
    const todoList = document.getElementById('todo-list');
    if (!todoList) return;

    todoList.innerHTML = '';

    // Apply Filter & Search
    let filtered = this.tasks.filter(task => {
      if (this.activeFilter === 'active' && task.completed) return false;
      if (this.activeFilter === 'completed' && !task.completed) return false;
      if (this.searchQuery && !task.title.toLowerCase().includes(this.searchQuery)) return false;
      return true;
    });

    // Apply Sorting
    filtered.sort((a, b) => {
      switch (this.activeSort) {
        case 'created-asc':
          return a.createdAt - b.createdAt;
        case 'created-desc':
          return b.createdAt - a.createdAt;
        case 'due-asc':
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return a.dueDate.localeCompare(b.dueDate);
        case 'due-desc':
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return b.dueDate.localeCompare(a.dueDate);
        case 'priority-desc':
          return this.priorityMap[b.priority] - this.priorityMap[a.priority];
        case 'priority-asc':
          return this.priorityMap[a.priority] - this.priorityMap[b.priority];
        default:
          return b.createdAt - a.createdAt;
      }
    });

    // Render list items
    if (filtered.length === 0) {
      todoList.innerHTML = `
        <li style="display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 3rem 1rem; width: 100%; color: var(--text-secondary); text-align: center; background: rgba(255,255,255,0.01); border: 1px dashed var(--border-glass); border-radius: var(--radius-lg);">
          <svg aria-hidden="true" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" style="color: var(--text-muted); margin-bottom: var(--space-xs);">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801-1.206a2.25 2.25 0 0 0-3.302 0m3.302 0a2.25 2.25 0 0 1 3.302 0m-3.302 0a2.25 2.25 0 0 0-3.302 0m3.302 0a2.25 2.25 0 0 1 3.302 0M9 6.03h6.03"/>
          </svg>
          <h3>No Tasks Found</h3>
          <p>${this.tasks.length === 0 ? 'Create a task above to begin organizing your work.' : 'Try adjusting your search query or filters.'}</p>
        </li>
      `;
    } else {
      todoList.innerHTML = filtered.map(task => {
        const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date().setHours(0,0,0,0);
        let dateBadge = '';
        if (task.dueDate) {
          const date = new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
          dateBadge = `<span class="todo-date-badge ${isOverdue ? 'overdue' : ''}">${date}</span>`;
        }

        return `
          <li class="todo-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
            <div style="display: flex; align-items: flex-start; gap: var(--space-md); flex: 1;">
              <button class="todo-checkbox-btn" aria-label="Toggle completed state for ${task.title}" aria-checked="${task.completed}">
                <div class="custom-checkbox">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              </button>
              
              <div class="todo-item-info">
                <span class="todo-item-title">${task.title}</span>
                <div class="todo-item-badges">
                  <span class="todo-priority-badge ${task.priority}">${task.priority}</span>
                  ${dateBadge}
                </div>
              </div>
            </div>

            <div class="todo-item-actions">
              <button class="btn-icon btn-edit" aria-label="Edit task ${task.title}" type="button">
                <svg aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"/>
                </svg>
              </button>
              <button class="btn-icon btn-delete" aria-label="Delete task ${task.title}" type="button" style="color: var(--error);">
                <svg aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/>
                </svg>
              </button>
            </div>
          </li>
        `;
      }).join('');
    }

    this.updateProgress();
  },

  updateProgress: function() {
    const textEl = document.getElementById('progress-text');
    const pctEl = document.getElementById('progress-percentage');
    const fillEl = document.getElementById('progress-fill');

    if (!textEl || !pctEl || !fillEl) return;

    const total = this.tasks.length;
    const completed = this.tasks.filter(t => t.completed).length;
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

    textEl.textContent = `${completed} of ${total} task${total === 1 ? '' : 's'} completed`;
    pctEl.textContent = `${pct}%`;
    fillEl.style.width = `${pct}%`;
    fillEl.setAttribute('aria-valuenow', pct);
  },

  announceToScreenReader: function(message) {
    const announcer = document.getElementById('todo-live-announcer');
    if (announcer) {
      announcer.textContent = '';
      setTimeout(() => {
        announcer.textContent = message;
      }, 100);
    }
  },

  destroy: function() {
    // Clear notifications or backups when routing away
    this.deletedTaskBackup = null;
    this.hideUndoToast();
    if (this.toastTimeout) clearTimeout(this.toastTimeout);
  }
};
