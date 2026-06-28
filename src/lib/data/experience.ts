/**
 * Experience app data — work history, headlined by Nodus Labs.
 *
 * TODO: Replace placeholder role, dates, and bullets with real details.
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
		company: 'Nodus Labs',
		// TODO: Replace with actual role at Nodus Labs.
		role: 'Software Engineer',
		// TODO: Replace with actual start/end dates.
		startDate: '2023-01',
		endDate: 'Present',
		// TODO: Replace with actual responsibilities and achievements.
		bullets: [
			'Leading TODO initiative — replace with real responsibility.',
			'Delivering TODO feature — replace with real responsibility.',
			'Collaborating with TODO teams — replace with real responsibility.'
		]
	},
	{
		company: 'Previous Company',
		// TODO: Replace with actual prior role.
		role: 'Software Engineer',
		// TODO: Replace with actual prior dates.
		startDate: '2021-06',
		endDate: '2022-12',
		// TODO: Replace with actual prior responsibilities.
		bullets: [
			'Built and maintained TODO — replace with real responsibility.',
			'Improved TODO metric — replace with real responsibility.'
		]
	}
];
