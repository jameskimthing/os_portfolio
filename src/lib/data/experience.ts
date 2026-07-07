/**
 * Experience app data — work history.
 */
export interface Job {
	company: string;
	role: string;
	startDate: string;
	endDate: string;
	bullets: string[];
}

export const jobs: Job[] = [
	{
		company: 'Nodus Labs | InfraNodus',
		role: 'Freelance Contract Software Architect (remote, U.K.)',
		startDate: '2024-03',
		endDate: '2024-07',
		bullets: [
			'Implemented AI features for a paid browser extension (1000+ users) on text network analysis: topic filtering, intelligent search, and AI chat.',
			'Built the backend in Express, Node.js, and Docker: text embedding and analysis, multi-source web scraping with proxies, caching, and vector search.',
			'Added custom auth, request queuing, and load optimization; documented the API with Swagger.',
			'Built an Obsidian plugin with context-aware file search, an interactive graph view, and AI topic summarization; shipped experimental AI chat interfaces for Telegram and WhatsApp.'
		]
	},
	{
		company: 'G-TELP | English Language Proficiency',
		role: 'IT Developer, Web Division',
		startDate: '2023-10',
		endDate: '2024-01',
		bullets: [
			'Built the new Official Education Service homepage (frontend, backend, UI/UX) with an interactive, highly responsive interface.',
			'Built a separate admin page so non-technical staff could update site sections without engineering involvement.'
		]
	},
	{
		company: 'Project GIVEN',
		role: 'Lead Developer & Designer',
		startDate: '2023-06',
		endDate: '2023-07',
		bullets: [
			'Programmed and designed the projectgiven.org homepage: main overview, separate tabs, and numerous image carousel cards with descriptions.',
			'Built a separate admin page for non-technical administrators to update site content.'
		]
	}
];
