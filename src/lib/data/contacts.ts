/**
 * Contact app data.
 */
export interface ContactInfo {
	email: string;
	github: string;
	linkedin: string;
	links: { label: string; url: string }[];
}

export const contactInfo: ContactInfo = {
	email: 'jamesk8@illinois.edu',
	github: 'https://github.com/jameskimthing',
	linkedin: 'https://www.linkedin.com/in/jameskimthing/',
	links: [{ label: 'Personal Site', url: 'https://portfolio.jkim.app' }]
};
