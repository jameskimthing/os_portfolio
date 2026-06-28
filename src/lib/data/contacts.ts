/**
 * Contact app data.
 *
 * TODO: Replace placeholder email and LinkedIn URL with real values.
 */
export interface ContactInfo {
	email: string;
	github: string;
	linkedin: string;
	links: { label: string; url: string }[];
}

export const contactInfo: ContactInfo = {
	// TODO: Replace with real email address.
	email: 'hello@jameskim.dev',
	github: 'https://github.com/jameskimthing',
	// TODO: Replace with real LinkedIn profile URL.
	linkedin: '#TODO-linkedin-url',
	// TODO: Replace with any additional links (blog, portfolio, etc.).
	links: [
		{ label: 'Personal Site', url: '#' },
		{ label: 'Blog', url: '#' }
	]
};
