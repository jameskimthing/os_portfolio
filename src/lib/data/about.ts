/**
 * About app data.
 */
export interface AboutData {
	name: string;
	role: string;
	location: string;
	bio: string;
	background: string[];
	photoUrl: string;
}

export const aboutData: AboutData = {
	name: 'James Kim',
	role: 'Software Developer',
	location: 'Champaign, IL',
	bio: 'Software developer studying Information Science and Data Science at UIUC. I build web and mobile applications with Svelte, Flutter, Tailwind CSS, and Firebase — from browser extensions and real-time chat apps to telemedicine tools and education-service sites.',
	background: [
		'Freshman at the University of Illinois Urbana-Champaign, majoring in Information Science and Data Science.',
		'Tools I reach for most: TypeScript, Svelte/SvelteKit, React, Node.js, Express, Docker, Supabase, Tailwind CSS, Python, TensorFlow.',
		'Shipped contracts include AI features and an Obsidian plugin for InfraNodus (Nodus Labs), the G-TELP English-proficiency education service homepage, and the Project GIVEN nonprofit site.'
	],
	photoUrl: ''
};
