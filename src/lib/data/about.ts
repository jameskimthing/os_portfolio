/**
 * About app data.
 *
 * TODO: Replace placeholder values with real personal content and photo.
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
	// TODO: Replace with real role/title.
	role: 'Software Engineer',
	// TODO: Replace with real location.
	location: 'San Francisco, CA',
	// TODO: Replace with real bio paragraph.
	bio: 'Passionate builder of elegant, user-focused software. Experienced across the full stack, from interactive frontends to scalable backend services. Always learning, always shipping.',
	// TODO: Replace with real background highlights.
	background: [
		'Background point one — TODO: replace with real detail.',
		'Background point two — TODO: replace with real detail.',
		'Background point three — TODO: replace with real detail.'
	],
	// TODO: Drop photo in static/ and set the path, e.g. "/photo.jpg". Leave empty for placeholder box.
	photoUrl: ''
};
