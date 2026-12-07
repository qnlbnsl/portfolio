/**
 * The résumé. The Experience page renders this file as it stands, in this order.
 *
 * @typedef {object} Role
 * @property {string} id
 * @property {string} title
 * @property {string} [qualifier] - Shown beside the period, even when the role is collapsed.
 * @property {string} period
 * @property {string[]} achievements
 * @property {string[]} technologies
 * @property {string | null} link - A post about this work, when there is one.
 *
 * @typedef {object} Company
 * @property {string} name
 * @property {string} displayName
 * @property {string} location
 * @property {string} duration
 * @property {string} about - One sentence: what the company does.
 * @property {Role[]} roles
 *
 * @typedef {object} Area
 * @property {string} id
 * @property {string} name
 * @property {string} summary - One or two sentences, drawn from the roles below.
 * @property {string[]} tools - Each one is named in a role's `technologies`.
 * @property {string} role - The id of the role that shows this work best.
 */

/** @type {Company[]} */
export const experience = [
	{
		name: 'Immersive Tech, Inc.',
		displayName: 'Immertec',
		location: 'Tampa, FL',
		duration: 'Dec 2018 - Present',
		about:
			'Streams live surgical cases, so a physician can learn from a procedure without traveling to it.',
		roles: [
			{
				id: 'systems-engineer',
				title: 'Systems Engineer',
				period: 'Oct 2025 - Present',
				achievements: [
					'Develop software and integrate hardware for immersive healthcare training and live medical video systems.',
					'Manage cloud infrastructure with Terraform, Google Cloud, and containerized services.',
					'Connect application development with deployment automation, observability, identity, and access management.',
					'Provide technical guidance across software, infrastructure, and security work.'
				],
				technologies: ['TypeScript', 'Python', 'Go', 'C++', 'Terraform', 'Google Cloud', 'Docker'],
				link: null
			},
			{
				id: 'program-manager',
				title: 'Program Manager, R&D',
				qualifier: 'Part-time since Oct 2025',
				period: 'Jan 2023 - Present',
				achievements: [
					'Manage research and development projects for immersive healthcare training with the CTO and cross-functional teams.',
					'Coordinate patent applications and grant-writing initiatives.',
					'Support research into virtual reality training in rural healthcare settings.'
				],
				technologies: ['Program Management', 'Grant Writing', 'AR/VR/XR', 'Research Coordination'],
				link: '/blog/patent'
			},
			{
				id: 'compliance',
				title: 'Compliance and Security Officer',
				period: 'Jan 2022 - Present',
				achievements: [
					'Coordinate SOC 2 Type II audit preparation and healthcare privacy and security programs.',
					'Develop security policies, collect audit evidence, and manage remediation work.',
					'Work with engineering and operations to put access controls and privacy practices into day-to-day systems.'
				],
				technologies: ['SOC 2', 'HIPAA', 'Security Auditing', 'Privacy', 'Risk Assessment'],
				link: null
			},
			{
				id: 'devops',
				title: 'DevOps & Infrastructure Engineer',
				period: 'Jan 2021 - Oct 2025',
				achievements: [
					'Designed and maintained infrastructure as code using Terraform.',
					'Led the migration of company cloud infrastructure from AWS to Google Cloud.',
					'Managed Cloud Run services, containers, networking, and service-account access.',
					'Built GitHub Actions workflows for deployments and infrastructure management.'
				],
				technologies: ['Terraform', 'AWS', 'Google Cloud', 'GitHub Actions', 'Docker', 'Cloud Run'],
				link: null
			},
			{
				id: 'software-dev',
				title: 'Full-Stack Software Developer',
				period: 'Aug 2020 - Oct 2025',
				achievements: [
					'Developed applications and backend services for immersive healthcare training.',
					'Used Firebase to connect data and application behavior across platforms.',
					'Built interfaces and integrated software with medical video hardware.'
				],
				technologies: ['JavaScript', 'TypeScript', 'Go', 'C++', 'Python', 'Firebase'],
				link: null
			},
			{
				id: 'product-manager',
				title: 'Product Manager, Medoptic',
				period: 'Jan 2020 - Aug 2020',
				achievements: [
					'Led design and development work on the Medoptic V1 cart system.',
					'Gathered physician feedback in operating rooms and used it to prioritize product features.',
					'Coordinated an international development team working on the Medoptic mobile application.',
					'Worked with healthcare regulatory requirements throughout product development.'
				],
				technologies: [
					'Product Management',
					'User Research',
					'Hardware Integration',
					'Mobile Applications'
				],
				link: null
			},
			{
				id: 'network-security',
				title: 'Network Security Engineer',
				qualifier: 'Intern from Dec 2018',
				period: 'Jul 2019 - Jan 2022',
				achievements: [
					'Designed and implemented user-management systems using RADIUS, Azure Active Directory, LDAPS, and single sign-on.',
					'Managed Mac and Windows device deployment policies with Mosyle Business and Microsoft Intune.',
					'Supported security and asset management for deployed infrastructure.',
					'Developed and maintained policies supporting security and compliance programs.'
				],
				technologies: [
					'RADIUS',
					'SSO',
					'Azure AD',
					'LDAPS',
					'Microsoft Intune',
					'Network Security'
				],
				link: null
			}
		]
	}
];

/**
 * The work, grouped by kind instead of by title. Home shows the first four
 * tools of each area; the Experience page shows them all.
 *
 * @type {Area[]}
 */
export const areas = [
	{
		id: 'software',
		name: 'Software',
		summary:
			'Applications and backend services for immersive healthcare training, and the software that connects to medical video hardware.',
		tools: ['TypeScript', 'Go', 'C++', 'Python', 'JavaScript', 'Firebase'],
		role: 'systems-engineer'
	},
	{
		id: 'infrastructure',
		name: 'Cloud infrastructure',
		summary:
			'The cloud platform written as code, with its deployments, identity and access. I led the company’s move from AWS to Google Cloud.',
		tools: ['Terraform', 'Google Cloud', 'Docker', 'GitHub Actions', 'Cloud Run', 'AWS'],
		role: 'devops'
	},
	{
		id: 'security',
		name: 'Security and compliance',
		summary:
			'SOC 2 Type II audit preparation, healthcare privacy and security programs, and the access controls that put them into day-to-day systems.',
		tools: ['SOC 2', 'HIPAA', 'Risk Assessment', 'SSO', 'Azure AD', 'RADIUS', 'Microsoft Intune'],
		role: 'compliance'
	},
	{
		id: 'research',
		name: 'Research and product',
		summary:
			'Research and development projects with the CTO, patent applications and grant writing. Earlier, product manager for the Medoptic cart, taking physician feedback in operating rooms.',
		tools: [
			'Program Management',
			'Grant Writing',
			'AR/VR/XR',
			'User Research',
			'Product Management',
			'Hardware Integration'
		],
		role: 'program-manager'
	}
];
