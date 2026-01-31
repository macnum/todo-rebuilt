export default class Project {
	constructor(name) {
		this.tasks = [];
		this.name = name;
		this.id = crypto.randomUUID();
	}
	addTask(task) {
		this.tasks.push(task);
	}
	removeTask(taskID) {
		this.tasks = this.tasks.filter((task) => task.id !== taskID);
	}
	getTask(taskID) {
		return this.tasks.find((task) => task.id === taskID);
	}
	updateTask(taskID, updateData) {
		const task = this.getTask(taskID);
		if (!task) return;
		Object.assign(task, updateData);
	}
}
