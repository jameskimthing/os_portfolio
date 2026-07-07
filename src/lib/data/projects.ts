/**
 * Projects app data.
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
		name: 'minimalist-focus-timer',
		description: 'A Pomodoro browser extension for Chrome and Firefox, with a dynamic pie-progress icon, configurable session lengths, and a notification sound. Used by 1000+ users across both extension stores.',
		tech: ['JavaScript', 'HTML5', 'CSS3', 'Chrome Extensions API', 'WebExtensions API'],
		url: 'https://chromewebstore.google.com/detail/pomodoro-focus-timer/eglbnllngiannimbjimkpjklnjgelnoi',
		repoUrl: 'https://github.com/jameskimthing/minimalist-focus-timer'
	},
	{
		name: 'aws-icons',
		description: 'A searchable, copy-ready index of AWS Architecture Icons built in Svelte + TypeScript, deployed to GitHub Pages.',
		tech: ['Svelte', 'SvelteKit', 'TypeScript', 'Tailwind CSS', 'Vite'],
		url: 'https://jameskimthing.github.io/aws-icons/',
		repoUrl: 'https://github.com/jameskimthing/aws-icons'
	},
	{
		name: 'discord-clone-web',
		description: 'A web-based Discord clone with text channels, servers, and WebRTC voice chat, backed by Supabase.',
		tech: ['Svelte', 'SvelteKit', 'TypeScript', 'Supabase', 'WebRTC'],
		url: 'https://discord-clone-thing.vercel.app/',
		repoUrl: 'https://github.com/jameskimthing/discord-clone-web'
	},
	{
		name: 'L-System Playground',
		description: 'An interactive 2D L-system playground with custom pattern generation, rules, and actions.',
		tech: ['Svelte', 'SvelteKit', 'Tailwind CSS'],
		url: 'https://jameskimthing.github.io/l-system-playground',
		repoUrl: 'https://github.com/jameskimthing/l-system-playground'
	},
	{
		name: 'My Utilities',
		description: 'A utility site with user authentication, a password manager (with encryption), site transitions, and L-systems.',
		tech: ['Svelte', 'SvelteKit', 'Tailwind CSS', 'Supabase'],
		url: 'https://jameskimthing.github.io/my-utilities',
		repoUrl: 'https://github.com/jameskimthing/my-utilities'
	},
	{
		name: 'Tables',
		description: 'A tag-based organizer that groups items under accounts, then folders, then tables — with public and private folders and editing.',
		tech: ['Svelte', 'SvelteKit', 'Tailwind CSS', 'Supabase'],
		url: 'https://james-tables.vercel.app/',
		repoUrl: 'https://github.com/jameskimthing/tables'
	},
	{
		name: 'Project GIVEN',
		description: 'The homepage for a nonprofit: main overview, separate tabs, and numerous image carousel cards with descriptions, plus a separate admin page.',
		tech: ['Svelte', 'SvelteKit', 'Firebase', 'Tailwind CSS', 'Vercel'],
		url: 'https://projectgiven.org/',
		repoUrl: ''
	},
	{
		name: 'Tab Container',
		description: 'A simple container that lets me change the site title and the site icon.',
		tech: ['JavaScript', 'HTML5', 'CSS3'],
		url: 'https://container.jkim.app',
		repoUrl: 'https://github.com/jameskimthing/tab-container'
	}
];
