/**
 * Certificates app data.
 * `kind` separates the official, post-exam professional certs from the
 * online course / MOOC certs. The Certificates app renders these as
 * two distinct sections in the All tab.
 */
export interface Certificate {
	name: string;
	issuer: string;
	date?: string;
	verifyUrl: string;
	badgeUrl: string;
	kind: 'professional' | 'course';
}

export const certificates: Certificate[] = [
	// ---- Professional (post-exam) certifications ----
	{
		name: 'TensorFlow Developer Certificate',
		issuer: 'TensorFlow (Google)',
		date: '2023-09-03',
		verifyUrl: 'https://developers.google.com/certification/directory/tensorflow',
		badgeUrl: '/certs/tensorflow-developer.png',
		kind: 'professional'
	},
	{
		name: 'AWS Certified Cloud Practitioner',
		issuer: 'Amazon Web Services',
		date: '2023-07-05',
		verifyUrl: 'https://aws.amazon.com/verification',
		badgeUrl: '/certs/aws-ccp.png',
		kind: 'professional'
	},
	{
		name: 'Google Certified Educator Level 1',
		issuer: 'Google for Education',
		date: '2023-10-09',
		verifyUrl: '',
		badgeUrl: '/certs/google-edu-1.png',
		kind: 'professional'
	},
	{
		name: 'Google Certified Educator Level 2',
		issuer: 'Google for Education',
		date: '2023-10-15',
		verifyUrl: '',
		badgeUrl: '/certs/google-edu-2.png',
		kind: 'professional'
	},

	// ---- Course / MOOC certificates ----
	{
		name: 'CS50x',
		issuer: 'Harvard CS50',
		date: '2021',
		verifyUrl: 'https://cs50.harvard.edu/certificates/ece3eb60-e5a0-4835-a4c8-0e08d6cd2574',
		badgeUrl: '/certs/course-cs50x.png',
		kind: 'course'
	},
	{
		name: "CS50's Introduction to Artificial Intelligence with Python",
		issuer: 'Harvard CS50',
		date: '2023',
		verifyUrl: 'https://cs50.harvard.edu/certificates/0146bb4b-e155-4cba-a03c-dea19348c332',
		badgeUrl: '/certs/course-cs50-ai.png',
		kind: 'course'
	},
	{
		name: "CS50's Introduction to Game Development",
		issuer: 'Harvard CS50',
		date: '2023',
		verifyUrl: 'https://cs50.harvard.edu/certificates/e5d21003-5653-42a0-aa88-8cba1f170442',
		badgeUrl: '/certs/course-cs50-g.png',
		kind: 'course'
	},
	{
		name: 'AP® Calculus BC',
		issuer: 'DavidsonNext (edX)',
		date: '2021-03-03',
		verifyUrl: 'https://courses.edx.org/certificates/bf4007c397174fe8a192928a83623a06',
		badgeUrl: '/certs/course-calculus-bc.png',
		kind: 'course'
	},
	{
		name: 'Single Variable Calculus',
		issuer: 'University of Pennsylvania (Coursera)',
		date: '2023-08-12',
		verifyUrl: 'https://coursera.org/verify/7594FXUK63UM',
		badgeUrl: '/certs/course-single-var-calc.png',
		kind: 'course'
	},
	{
		name: 'Introduction to Calculus',
		issuer: 'University of Sydney (Coursera)',
		date: '2023-08-12',
		verifyUrl: 'https://coursera.org/verify/DD9YHXF9LKUL',
		badgeUrl: '/certs/course-intro-calculus.png',
		kind: 'course'
	},
	{
		name: 'Flutter & Dart — The Complete Guide [2023 Edition]',
		issuer: 'Udemy / Academind (Maximilian Schwarzmüller)',
		date: '2023-08-10',
		verifyUrl: 'https://ude.my/UC-e412ff3a-e831-44b2-99f6-892bc9e50be0',
		badgeUrl: '/certs/course-flutter.jpg',
		kind: 'course'
	},
	{
		name: 'AWS Certified Cloud Practitioner (CLF-C01) | AWS Essentials',
		issuer: 'Udemy / Academind (Maximilian Schwarzmüller)',
		date: '2023-01-16',
		verifyUrl: 'https://ude.my/UC-e472305d-9216-42bd-a2be-c18749197b1e',
		badgeUrl: '/certs/course-aws-udemy.jpg',
		kind: 'course'
	},
	{
		name: 'Introduction to TensorFlow for AI, Machine Learning, and Deep Learning',
		issuer: 'DeepLearning.AI (Coursera)',
		date: '2023-08-21',
		verifyUrl: 'https://coursera.org/verify/MQUFHM24FOUW',
		badgeUrl: '/certs/course-tf-1.png',
		kind: 'course'
	},
	{
		name: 'Convolutional Neural Networks in TensorFlow',
		issuer: 'DeepLearning.AI (Coursera)',
		date: '2023-08',
		verifyUrl: 'https://coursera.org/verify/4VQL7ENCA7WR',
		badgeUrl: '/certs/course-tf-4.png',
		kind: 'course'
	},
	{
		name: 'Natural Language Processing in TensorFlow',
		issuer: 'DeepLearning.AI (Coursera)',
		date: '2023-08-25',
		verifyUrl: 'https://coursera.org/verify/G3GB6MN8AUVE',
		badgeUrl: '/certs/course-tf-2.png',
		kind: 'course'
	},
	{
		name: 'Sequences, Time Series and Prediction',
		issuer: 'DeepLearning.AI (Coursera)',
		date: '2023-08-27',
		verifyUrl: 'https://coursera.org/verify/DNCTEERSPHHT',
		badgeUrl: '/certs/course-tf-3.png',
		kind: 'course'
	},
	{
		name: 'DeepLearning.AI TensorFlow Developer Professional Certificate',
		issuer: 'DeepLearning.AI (Coursera)',
		date: '2023-08-27',
		verifyUrl: 'https://coursera.org/verify/professional-cert/2LQQDXB7ZAW4',
		badgeUrl: '/certs/course-dlai-tensorflow.png',
		kind: 'course'
	}
];
