import { todayDate } from './utils.js';
import getDateLabel from './utils.js';
const DOM = (function () {
	function renderInbox(manager, editingTaskId) {
		const list = document.querySelector('.task-list');
		list.innerHTML = '';

		manager.projects.forEach((project) => {
			const inboxTasks = project.tasks;
			if (inboxTasks.length > 0) {
				const ul = document.createElement('ul');
				const liCard = document.createElement('li');
				liCard.className = 'inbox-item';
				liCard.textContent = project.name;

				liCard.dataset.id = project.id;

				inboxTasks.forEach((task) => {
					const li = document.createElement('li');
					li.className = 'list-item';
					li.dataset.id = task.id;
					li.dataset.inboxProjectId = project.id;

					if (editingTaskId === task.id) {
						// Render edit mode (input + save/cancel buttons)
						const inputText = document.createElement('input');
						inputText.type = 'text';
						inputText.className = 'input-text';
						inputText.value = task.title;

						const saveButton = createBtnIcon(
							'save-task',
							'fa-solid fa-floppy-disk',
						);
						const cancelButton = createBtnIcon(
							'cancel-task',
							'fa-solid fa-ban',
						);

						li.appendChild(inputText);
						li.appendChild(saveButton);
						li.appendChild(cancelButton);
					} else {
						const leftContainer = document.createElement('div');
						leftContainer.className = 'left-container';

						const checkBox = document.createElement('input');
						checkBox.type = 'checkbox';
						checkBox.className = 'check-box';
						checkBox.checked = task.completed;

						if (task.completed) {
							li.classList.add('completed');
						}

						const leftCard = document.createElement('div');
						leftCard.className = 'left-card';

						const titleText = document.createElement('span');
						titleText.className = 'title-text';
						titleText.textContent = task.title;

						const dueDateText = document.createElement('div');
						dueDateText.className = 'dueDate-text';
						if (task.dueDate === '') {
							dueDateText.textContent = 'No date';
						} else {
							dueDateText.textContent = getDateLabel(
								task.dueDate,
							);
						}

						const priority = document.createElement('span');
						priority.className = 'priority';
						priority.textContent = task.priority;
						switch (task.priority) {
							case 'low':
								li.classList.add('priority-low');
								break;
							case 'medium':
								li.classList.add('priority-medium');
								break;
							case 'high':
								li.classList.add('priority-high');
								break;
							case 'none':
								li.classList.add('priority-none');
								break;
						}

						leftCard.appendChild(titleText);
						leftCard.appendChild(dueDateText);

						leftContainer.appendChild(checkBox);
						leftContainer.appendChild(leftCard);
						leftContainer.appendChild(priority);

						const rightContainer = document.createElement('div');
						rightContainer.className = 'right-container';

						const actionCard = document.createElement('div');
						actionCard.className = 'action-card';

						const editButton = createBtnIcon(
							'edit-task',
							'fa-solid fa-edit',
						);
						const deleteButton = createBtnIcon(
							'delete-task',
							'fa-solid fa-trash',
						);

						actionCard.appendChild(editButton);
						actionCard.appendChild(deleteButton);

						rightContainer.appendChild(actionCard);

						li.appendChild(leftContainer);
						li.appendChild(rightContainer);
					}
					ul.appendChild(li);
				});

				liCard.appendChild(ul);
				list.appendChild(liCard);
			}
		});
	}
	function renderToday(manager, editingTaskId) {
		const list = document.querySelector('.task-list');
		list.innerHTML = '';

		manager.projects.forEach((project) => {
			const todayTasks = project.tasks.filter(
				(task) => task.dueDate === todayDate,
			);
			if (todayTasks.length > 0) {
				const ul = document.createElement('ul');
				const liCard = document.createElement('li');
				liCard.className = 'today-item';
				liCard.textContent = project.name;

				liCard.dataset.id = project.id;

				todayTasks.forEach((task) => {
					const li = document.createElement('li');
					li.className = 'list-item';
					li.dataset.id = task.id;
					li.dataset.projectId = project.id;

					if (editingTaskId === task.id) {
						// Render edit mode (input + save/cancel buttons)
						const inputText = document.createElement('input');
						inputText.type = 'text';
						inputText.className = 'input-text';
						inputText.value = task.title;

						const saveButton = createBtnIcon(
							'save-task',
							'fa-solid fa-floppy-disk',
						);
						const cancelButton = createBtnIcon(
							'cancel-task',
							'fa-solid fa-ban',
						);

						li.appendChild(inputText);
						li.appendChild(saveButton);
						li.appendChild(cancelButton);
					} else {
						const leftContainer = document.createElement('div');
						leftContainer.className = 'left-container';

						const checkBox = document.createElement('input');
						checkBox.type = 'checkbox';
						checkBox.className = 'check-box';
						checkBox.checked = task.completed;

						if (task.completed) {
							li.classList.add('completed');
						}

						const leftCard = document.createElement('div');
						leftCard.className = 'left-card';

						const titleText = document.createElement('span');
						titleText.className = 'title-text';
						titleText.textContent = task.title;

						const dueDateText = document.createElement('div');
						dueDateText.className = 'dueDate-text';
						if (task.dueDate === '') {
							dueDateText.textContent = 'No date';
						} else {
							dueDateText.textContent = getDateLabel(
								task.dueDate,
							);
						}

						const priority = document.createElement('span');
						priority.className = 'priority';
						priority.textContent = task.priority;
						switch (task.priority) {
							case 'low':
								li.classList.add('priority-low');
								break;
							case 'medium':
								li.classList.add('priority-medium');
								break;
							case 'high':
								li.classList.add('priority-high');
								break;
							case 'none':
								li.classList.add('priority-none');
								break;
						}

						leftCard.appendChild(titleText);
						leftCard.appendChild(dueDateText);

						leftContainer.appendChild(checkBox);
						leftContainer.appendChild(leftCard);
						leftContainer.appendChild(priority);

						const rightContainer = document.createElement('div');
						rightContainer.className = 'right-container';

						const actionCard = document.createElement('div');
						actionCard.className = 'action-card';

						const editButton = createBtnIcon(
							'edit-task',
							'fa-solid fa-edit',
						);
						const deleteButton = createBtnIcon(
							'delete-task',
							'fa-solid fa-trash',
						);

						actionCard.appendChild(editButton);
						actionCard.appendChild(deleteButton);

						rightContainer.appendChild(actionCard);

						li.appendChild(leftContainer);
						li.appendChild(rightContainer);
					}
					ul.appendChild(li);
				});

				liCard.appendChild(ul);
				list.appendChild(liCard);
			}
		});
	}
	function renderProject(manager, editingProjectId) {
		const list = document.querySelector('.project-list');
		list.innerHTML = '';
		manager.projects.forEach((project) => {
			const li = document.createElement('li');
			li.className = 'project-item';
			li.dataset.id = project.id;

			if (editingProjectId === project.id) {
				const inputText = document.createElement('input');
				inputText.type = 'text';
				inputText.className = 'project-input-text';
				inputText.value = project.name;

				const saveButton = createBtnIcon(
					'save-project-name',
					'fa-solid fa-floppy-disk',
				);
				const cancelButton = createBtnIcon(
					'cancel-project-name',
					'fa-solid fa-ban',
				);
				const actionCard = document.createElement('div');
				actionCard.className = 'action-card';
				actionCard.appendChild(saveButton);
				actionCard.appendChild(cancelButton);
				li.appendChild(inputText);
				li.appendChild(actionCard);
			} else {
				const spanText = document.createElement('span');
				spanText.className = 'span-text';
				spanText.textContent = project.name;

				const rightContainer = document.createElement('div');
				rightContainer.className = 'right-container';
				const editButton = createBtnIcon(
					'edit-project-name',
					'fa-solid fa-edit',
				);
				const deleteButton = createBtnIcon(
					'delete-project',
					'fa-solid fa-trash',
				);
				rightContainer.appendChild(editButton);
				rightContainer.appendChild(deleteButton);
				li.appendChild(spanText);
				li.appendChild(rightContainer);
			}

			list.appendChild(li);
		});
	}

	function renderTasks(project, editingTaskId) {
		const list = document.querySelector('.task-list');
		list.innerHTML = '';

		if (project.tasks.length === 0) {
			const li = document.createElement('li');
			li.className = 'empty-task';
			li.innerHTML = `
    <div class="empty-task__icon">
      <i class="fa-solid fa-clipboard-list"></i>
    </div>

    <p class="empty-task__title">No tasks yet</p>
    <p class="empty-task__subtitle">Press + to create a new task</p>
  `;
			list.appendChild(li);
		}
		project.tasks.forEach((task) => {
			console.log(task);
			const li = document.createElement('li');
			li.className = 'list-item';
			li.dataset.id = task.id;

			if (editingTaskId === task.id) {
				const inputText = document.createElement('input');
				inputText.type = 'text';
				inputText.className = 'input-text';
				console.log(task.title);
				inputText.value = task.title;

				const saveButton = createBtnIcon(
					'save-task',
					'fa-solid fa-floppy-disk',
				);
				const cancelButton = createBtnIcon(
					'cancel-task',
					'fa-solid fa-ban',
				);
				li.appendChild(inputText);
				li.appendChild(saveButton);
				li.appendChild(cancelButton);
			} else {
				const leftContainer = document.createElement('div');
				leftContainer.className = 'left-container';

				const checkBox = document.createElement('input');
				checkBox.type = 'checkbox';
				checkBox.className = 'check-box';
				checkBox.checked = task.completed;

				if (task.completed) {
					li.classList.add('completed');
				}

				const leftCard = document.createElement('div');
				leftCard.className = 'left-card';

				const titleText = document.createElement('span');
				titleText.className = 'title-text';
				titleText.textContent = task.title;

				const dueDateText = document.createElement('div');
				dueDateText.className = 'dueDate-text';
				if (task.dueDate === '') {
					dueDateText.textContent = 'No date';
				} else {
					dueDateText.textContent = getDateLabel(task.dueDate);
				}

				const priority = document.createElement('span');
				priority.className = 'priority';
				priority.textContent = task.priority;
				switch (task.priority) {
					case 'low':
						li.classList.add('priority-low');
						break;
					case 'medium':
						li.classList.add('priority-medium');
						break;
					case 'high':
						li.classList.add('priority-high');
						break;
					case 'none':
						li.classList.add('priority-none');
						break;
				}

				leftCard.appendChild(titleText);
				leftCard.appendChild(dueDateText);

				leftContainer.appendChild(checkBox);
				leftContainer.appendChild(leftCard);
				leftContainer.appendChild(priority);

				const rightContainer = document.createElement('div');
				rightContainer.className = 'right-container';

				const actionCard = document.createElement('div');
				actionCard.className = 'action-card';

				const editButton = createBtnIcon(
					'edit-task',
					'fa-solid fa-edit',
				);
				const deleteButton = createBtnIcon(
					'delete-task',
					'fa-solid fa-trash',
				);

				actionCard.appendChild(editButton);
				actionCard.appendChild(deleteButton);

				rightContainer.appendChild(actionCard);

				li.appendChild(leftContainer);
				li.appendChild(rightContainer);
			}
			list.appendChild(li);
		});
	}

	return { renderTasks, renderProject, renderToday, renderInbox };
})();

export default DOM;

function createBtnIcon(btnClass, iconClass) {
	const button = document.createElement('button');
	button.className = btnClass;

	const icon = document.createElement('i');
	icon.className = iconClass;

	button.appendChild(icon);
	return button;
}
