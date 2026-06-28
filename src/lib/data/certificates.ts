/**
 * Certificates app data.
 *
 * TODO: Fill in real dates, verification URLs, and badge image paths.
 */
export interface Certificate {
	name: string;
	issuer: string;
	date: string;
	verifyUrl: string;
	badgeUrl: string;
}

export const certificates: Certificate[] = [
	{
		name: 'TensorFlow Developer Certificate',
		issuer: 'Google / DeepLearning.AI',
		// TODO: Replace with actual issue date.
		date: '2024-01',
		// TODO: Replace with actual verification URL.
		verifyUrl: '#TODO-verify-tensorflow',
		// TODO: Replace with actual badge image path, or leave empty for placeholder.
		badgeUrl: ''
	},
	{
		name: 'AWS Certified Cloud Practitioner',
		issuer: 'Amazon Web Services',
		// TODO: Replace with actual issue date.
		date: '2023-08',
		// TODO: Replace with actual verification URL.
		verifyUrl: '#TODO-verify-aws-ccp',
		// TODO: Replace with actual badge image path, or leave empty for placeholder.
		badgeUrl: ''
	},
	{
		name: 'AWS Certified Solutions Architect – Associate',
		issuer: 'Amazon Web Services',
		// TODO: Replace with actual issue date.
		date: '2024-03',
		// TODO: Replace with actual verification URL.
		verifyUrl: '#TODO-verify-aws-saa',
		// TODO: Replace with actual badge image path, or leave empty for placeholder.
		badgeUrl: ''
	},
	{
		name: 'Google Certified Educator Level 1 & 2',
		issuer: 'Google for Education',
		// TODO: Replace with actual issue date.
		date: '2022-11',
		// TODO: Replace with actual verification URL.
		verifyUrl: '#TODO-verify-google-edu',
		// TODO: Replace with actual badge image path, or leave empty for placeholder.
		badgeUrl: ''
	}
];
