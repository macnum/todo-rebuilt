import './styles.css';
import Notify from 'simple-notify';
import 'simple-notify/dist/simple-notify.css';

import Task from './task.js';
import Project from './project.js';
import ProjectManager from './projectManager.js';
import DOM from './dom.js';
import { todayDate } from './utils.js';

const taskForm = document.querySelector('#taskForm');
const title = document.querySelector('#title');
const dueDate = document.querySelector('#dueDate');
const priority = document.querySelector('#priority');
const description = document.querySelector('#description');

const taskDialog = document.querySelector('#taskDialog');
const closeTaskDialog = document.querySelector('#closeTaskDialog');
const openTaskDialog = document.querySelector('#openTaskDialog');

const projectDialog = document.querySelector('#projectDialog');
const closeProjectDialog = document.querySelector('#closeProjectDialog');
const openProjectDialog = document.querySelector('#openProjectDialog');

const list = document.querySelector('.task-list');
const projectList = document.querySelector('.project-list');

const today = document.querySelector('#today');
const inbox = document.querySelector('#inbox');

dueDate.min = todayDate;
let editingTaskId = null;
let editingProjectId = null;
const savedData = localStorage.getItem('manager');
let manager;
let activeProject;
if (savedData) {
	const data = JSON.parse(savedData);
	manager = new ProjectManager(data.name);

	data.projects.forEach((projectData) => {
		const project = new Project(projectData.name);
		project.id = projectData.id;
		projectData.tasks.forEach((taskData) => {
			const task = new Task(
				taskData.title,
				taskData.dueDate,
				taskData.priority,
				taskData.description,
			);
			task.id = taskData.id;
			task.completed = taskData.completed;
			project.addTask(task);
		});
		manager.addProject(project);
	});
	manager.activeProjectId = data.activeProjectId;
} else {
	manager = new ProjectManager('My project');

	manager.addProject(new Project('Default'));
}
activeProject = manager.getActiveProject();

function createTask(e) {
	e.preventDefault();
	const newTask = new Task(
		title.value,
		dueDate.value,
		priority.value,
		description.value,
	);
	activeProject.addTask(newTask);
	DOM.renderTasks(activeProject, editingTaskId);
	saveToLocalStorage();
	console.log(manager);

	new Notify({
		status: 'success',
		title: 'Task added',
		text: 'Your task was added successfully',
		autoclose: true,
		autotimeout: 2000,
	});
	taskForm.reset();
	taskDialog.close();
}

function editItem(clickedItem) {
	const li = clickedItem.closest('.list-item');
	editingTaskId = li.dataset.id;
	if (li.dataset.inboxProjectId) {
		DOM.renderInbox(manager, editingTaskId);
	} else if (li.dataset.projectId) {
		DOM.renderToday(manager, editingTaskId);
	} else {
		DOM.renderTasks(activeProject, editingTaskId);
	}

	saveToLocalStorage();
}

function editProjectName(clickedItem) {
	const li = clickedItem.closest('.project-item');
	editingProjectId = li.dataset.id;
	DOM.renderProject(manager, editingProjectId);
	saveToLocalStorage();
}

function saveItem(clickedItem) {
	const li = clickedItem.closest('.list-item');
	const inputTitle = li.querySelector('.input-text');
	if (li.dataset.inboxProjectId) {
		const inboxProjectId = li.dataset.inboxProjectId;
		const project = manager.getProject(inboxProjectId);
		project.updateTask(editingTaskId, { title: inputTitle.value });
		editingTaskId = null;
		DOM.renderInbox(manager);
	} else if (li.dataset.projectId) {
		const projectId = li.dataset.projectId;
		const project = manager.getProject(projectId);
		project.updateTask(editingTaskId, { title: inputTitle.value });
		editingTaskId = null;
		DOM.renderToday(manager);
	} else {
		activeProject.updateTask(editingTaskId, { title: inputTitle.value });
		editingTaskId = null;
		DOM.renderTasks(activeProject, editingTaskId);
	}

	new Notify({
		status: 'info',
		title: 'Task edited',
		text: 'Your task was edited',
		autoclose: true,
		autotimeout: 2000,
	});

	saveToLocalStorage();
}

function cancelItem(clickedItem) {
	editingTaskId = null;
	const li = clickedItem.closest('.list-item');
	if (li.dataset.inboxProjectId) {
		DOM.renderInbox(manager);
	} else if (li.dataset.projectId) {
		const projectId = li.dataset.projectId;
		DOM.renderToday(manager);
	} else {
		DOM.renderTasks(activeProject, editingTaskId);
	}

	saveToLocalStorage();
}

function deleteItem(clickedItem) {
	const li = clickedItem.closest('.list-item');
	const taskID = li.dataset.id;
	if (li.dataset.inboxProjectId) {
		const inboxProjectId = li.dataset.inboxProjectId;
		const project = manager.getProject(inboxProjectId);
		project.removeTask(taskID);
		DOM.renderInbox(manager);
	} else if (li.dataset.projectId) {
		const projectId = li.dataset.projectId;
		const project = manager.getProject(projectId);
		project.removeTask(taskID);
		DOM.renderToday(manager);
	} else {
		activeProject.removeTask(taskID);
		DOM.renderTasks(activeProject, editingTaskId);
	}
	new Notify({
		status: 'warning',
		title: 'Task deleted',
		text: 'The task was removed',
		autoclose: true,
		autotimeout: 2000,
	});

	saveToLocalStorage();
}

function isCompleted(e) {
	const clickedItem = e.target;
	if (clickedItem.classList.contains('check-box')) {
		const li = clickedItem.closest('.list-item');
		const activeTaskID = li.dataset.id;

		if (li.dataset.inboxProjectId) {
			const inboxProjectId = li.dataset.inboxProjectId;
			const project = manager.getProject(inboxProjectId);
			project.getTask(activeTaskID).toggleComplete();
			DOM.renderInbox(manager);
		} else if (li.dataset.projectId) {
			const projectId = li.dataset.projectId;
			const project = manager.getProject(projectId);
			project.getTask(activeTaskID).toggleComplete();
			DOM.renderToday(manager);
		} else {
			activeProject.getTask(activeTaskID).toggleComplete();
			DOM.renderTasks(activeProject, editingTaskId);
		}
		saveToLocalStorage();
	}
}

function onClickButton(e) {
	const clickedItem = e.target;
	if (!clickedItem.parentElement) {
		return;
	}

	if (clickedItem.parentElement.classList.contains('save-task')) {
		saveItem(clickedItem);
	}
	if (clickedItem.parentElement.classList.contains('cancel-task')) {
		cancelItem(clickedItem);
	}
	if (clickedItem.parentElement.classList.contains('edit-task')) {
		editItem(clickedItem);
	}
	if (clickedItem.parentElement.classList.contains('delete-task')) {
		deleteItem(clickedItem);
	}
}

function onClickProjectButton(e) {
	let clickedItem = e.target;
	if (!clickedItem.parentElement) {
		return;
	}

	if (clickedItem.parentElement.classList.contains('edit-project-name')) {
		editProjectName(clickedItem);
	} else if (
		clickedItem.parentElement.classList.contains('save-project-name')
	) {
		saveProjectName(clickedItem);
	} else if (
		clickedItem.parentElement.classList.contains('cancel-project-name')
	) {
		cancelProjectName();
	} else if (clickedItem.parentElement.classList.contains('delete-project')) {
		deleteProject(clickedItem);
	}
}

function deleteProject(clickedItem) {
	const li = clickedItem.closest('.project-item');
	const projectID = li.dataset.id;
	if (manager.projects.length === 1) {
		alert('You must have at least one project!');
		return;
	}
	manager.removeProject(projectID);
	activeProject = manager.getActiveProject();
	DOM.renderTasks(activeProject, editingTaskId);
	DOM.renderProject(manager);
	new Notify({
		status: 'warning',
		title: 'Project deleted',
		text: 'The Project was removed',
		autoclose: true,
		autotimeout: 2000,
	});
	saveToLocalStorage();
}

function saveProjectName(clickedItem) {
	const li = clickedItem.closest('.project-item');
	const projectName = li.querySelector('.project-input-text');
	manager.updateProject(editingProjectId, { name: projectName.value });
	editingProjectId = null;
	DOM.renderProject(manager);
	saveToLocalStorage();
	new Notify({
		status: 'info',
		title: 'Project Edited',
		text: 'Your project was edited',
		autoclose: true,
		autotimeout: 2000,
	});
}

function cancelProjectName() {
	editingProjectId = null;
	DOM.renderProject(manager);
	saveToLocalStorage();
}

function createProject(e) {
	e.preventDefault();
	const projectNameInput = document.querySelector('#projectTitle');
	const newProject = new Project(projectNameInput.value);
	manager.addProject(newProject);
	manager.setActiveProject(newProject.id);
	activeProject = manager.getActiveProject();

	DOM.renderProject(manager);
	DOM.renderTasks(activeProject, editingTaskId);
	saveToLocalStorage();
	new Notify({
		title: 'Project created',
		text: projectNameInput.value,
	});
	console.log(manager);

	projectForm.reset();
	projectDialog.close();
}

function switchProject(e) {
	let clickedItem = e.target;

	if (clickedItem.classList.contains('project-item')) {
		const li = clickedItem.closest('li');
		const activeProjectId = li.dataset.id;
		manager.setActiveProject(activeProjectId);
		activeProject = manager.getActiveProject();

		DOM.renderProject(manager);
		DOM.renderTasks(activeProject, editingTaskId);
		saveToLocalStorage();
		new Notify({
			status: 'info',
			title: 'Project switched',
			autoclose: true,
			autotimeout: 2000,
		});
	}
}

function saveToLocalStorage() {
	const storage = localStorage.setItem('manager', JSON.stringify(manager));
}

function showTodayTasks() {
	DOM.renderToday(manager);
}
function showInboxTasks() {
	DOM.renderInbox(manager);
}

document.addEventListener('DOMContentLoaded', () => {
	DOM.renderTasks(activeProject, editingTaskId);
	DOM.renderProject(manager);
	saveToLocalStorage();

	list.addEventListener('change', isCompleted);

	list.addEventListener('click', onClickButton);
	projectList.addEventListener('click', switchProject);
	projectList.addEventListener('click', onClickProjectButton);

	taskForm.addEventListener('submit', createTask);
	projectForm.addEventListener('submit', createProject);

	today.addEventListener('click', showTodayTasks);
	inbox.addEventListener('click', showInboxTasks);

	openTaskDialog.addEventListener('click', () => {
		taskDialog.showModal();
	});

	closeTaskDialog.addEventListener('click', () => {
		taskDialog.close();
	});

	openProjectDialog.addEventListener('click', () => {
		projectDialog.showModal();
	});

	closeProjectDialog.addEventListener('click', () => {
		projectDialog.close();
	});
});
