// all the "me" stuff lives here, so updating the site mostly means editing this file

export const profile = {
	name: 'Adib El Dada',
	location: 'Hamilton, ON',
	status: 'open to co-op from January or May 2027',
	email: 'adib.eldada@gmail.com',
	github: 'https://github.com/adibeldada',
	linkedin: 'https://www.linkedin.com/in/adib-el-dada',
	leetcode: 'https://github.com/adibeldada/LeetCode',
	source: 'https://github.com/adibeldada/Adib-El-Dada-Portfolio',
	// the résumé people open or download: drop the new PDF into /public with this name to update it
	resumePdf: '/Adib_ElDada_Resume.pdf',
};

export const education = {
	school: 'McMaster University',
	degrees: 'Bachelor of Engineering & Management, Software Engineering & Management',
	when: 'expected May 2029',
	note: "Dean's Honour List (2025, 2026) · McMaster Award of Excellence",
};

export const experience = [{ role: 'Customer Experience Associate', org: 'Tuffee', when: 'May – Aug 2025' }];

export const competitions = [
	{ name: 'McMaster Engineering Competition: Programming', when: 'Nov 2026', result: '1st place with NOVA' },
	{ name: 'Mac-A-Thon', when: 'Feb 2026', result: 'built TriageFlow' },
	{ name: 'McMaster Engineering Competition: Programming', when: 'Nov 2025', result: '4th place with BridgeAid' },
];

export const openSource = [
	{
		name: '1Password load-secrets-action',
		url: 'https://github.com/1Password/load-secrets-action/pull/199',
		when: 'Oct 2026',
		what: 'PR #199 (merged): a CHANGELOG covering 20 releases, merged after code review',
	},
];

export const skills = [
	'Java',
	'Python',
	'TypeScript',
	'JavaScript',
	'SQL',
	'C/C++',
	'React',
	'Spring Boot',
	'Node.js',
	'AWS',
	'PostgreSQL',
	'Docker',
	'LLMs/RAG',
	'Git',
	'Linux',
];
