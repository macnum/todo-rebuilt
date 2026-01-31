export default class Task {
	constructor(title, dueDate, priority, description) {
		this.title = title;
		this.dueDate = dueDate;
		this.priority = priority;
		this.description = description;
		this.completed = false;
		this.id = crypto.randomUUID();
	}
	toggleComplete() {
		this.completed = !this.completed;
	}
}
