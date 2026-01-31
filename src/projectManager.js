export default class ProjectManager {
	constructor(name) {
		this.projects = [];
		this.name = name;
		this.activeProjectId = null;
	}
	addProject(project) {
		this.projects.push(project);
		if (!this.activeProjectId) {
			this.activeProjectId = project.id;
		}
	}

	removeProject(projectID) {
		this.projects = this.projects.filter(
			(project) => project.id !== projectID,
		);
		if (this.activeProjectId === projectID) {
			this.activeProjectId = this.projects.at(-1)?.id || null;
		}
	}
	getActiveProject() {
		return this.projects.find(
			(project) => project.id === this.activeProjectId,
		);
	}
	setActiveProject(projectID) {
		this.activeProjectId = projectID;
	}
	getProject(projectID) {
		return this.projects.find((project) => project.id === projectID);
	}
	updateProject(projectID, updateData) {
		const project = this.getProject(projectID);
		if (!project) return;
		Object.assign(project, updateData);
	}
}
