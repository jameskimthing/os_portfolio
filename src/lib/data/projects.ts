/**
 * Projects app data.
 *
 * TODO: Pull real projects from github.com/jameskimthing and replace placeholders.
 */
export interface Project {
	name: string;
	description: string;
	tech: string[];
	url: string;
	repoUrl: string;
}

export const projects: Project[] = [
	{
		name: 'project-one',
		// TODO: Replace with real project description.
		description: 'Placeholder project description — TODO: replace with real details.',
		// TODO: Replace with real tech stack.
		tech: ['Svelte', 'TypeScript', 'Tailwind CSS'],
		// TODO: Replace with real live/demo URL.
		url: '#TODO-live-url',
		// TODO: Replace with real repository URL.
		repoUrl: 'https://github.com/jameskimthing/project-one'
	},
	{
		name: 'project-two',
		// TODO: Replace with real project description.
		description: 'Placeholder project description — TODO: replace with real details.',
		// TODO: Replace with real tech stack.
		tech: ['React', 'Node.js', 'PostgreSQL'],
		// TODO: Replace with real live/demo URL.
		url: '#TODO-live-url',
		// TODO: Replace with real repository URL.
		repoUrl: 'https://github.com/jameskimthing/project-two'
	},
	{
		name: 'project-three',
		// TODO: Replace with real project description.
		description: 'Placeholder project description — TODO: replace with real details.',
		// TODO: Replace with real tech stack.
		tech: ['Python', 'FastAPI', 'Docker'],
		// TODO: Replace with real live/demo URL.
		url: '#TODO-live-url',
		// TODO: Replace with real repository URL.
		repoUrl: 'https://github.com/jameskimthing/project-three'
	}
];
