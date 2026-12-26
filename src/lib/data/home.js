// The words on Home, kept in one place so the Home page and its design
// variants (/variants/*) all say exactly the same thing. The words are the
// owner's, agreed on 2026-12-06.
import { experience } from '$lib/data/experience.js';
import { buildTimeline, yearByYear } from '$lib/utils/timeline.js';

/** The roles told one year at a time, oldest first. */
export function homeYears(today = new Date()) {
	return yearByYear(experience[0].roles, today);
}

/** Every role on one axis of years, newest first, as of `today`. */
export function homeTimeline(today = new Date()) {
	const timeline = buildTimeline(experience[0].roles, today);
	return { ...timeline, rows: [...timeline.rows].reverse() };
}

// The titles the opening line spins through, oldest first, landing on today's.
export const titles = [
	'network security engineer',
	'product manager',
	'full-stack developer',
	'DevOps engineer',
	'compliance officer',
	'program manager',
	'systems engineer'
];

/** @param {string} period - for example "Jan 2019 - Jan 2022" or "Oct 2025 - Present" */
export function years(period) {
	const [start, end] = period.split(' - ');
	const from = start.match(/\d{4}/)?.[0] ?? '';
	const to = end === 'Present' ? 'today' : (end.match(/\d{4}/)?.[0] ?? '');
	return from === to ? from : `${from} — ${to}`;
}

/** The line under the photo on Home. One is picked at random on each visit. */
export const captions = [
	'Yes, that’s me. I also write code, but I understand if you stopped here.',
	'Yes, that’s me. No, it’s not retouched. People ask.',
	'Yes, that’s me. The rest of the site is also about me.',
	'Yes, that’s me. I’d be distracted too. The work is below, whenever you’re ready.'
];

export const intro = {
	greeting: 'Hi. I’m Kunal. Welcome.',
	titles:
		'My titles have never really told anyone what I do… because the honest answer is: everything.',
	// The old saying, whole. Pages that animate it strike through the middle.
	jack: [
		'A jack of all trades is ',
		'a master of none, but',
		' oftentimes better than a master of one.'
	],
	notBest:
		'I’m not the best software developer out there. I’m sure there are plenty better. I’m not the best researcher either.',
	thesis: 'What I can do is keep a lot of very different things running at the same time.',
	execute:
		'At a brand-new company, when one person has to fill five roles, that’s the thing you need. Not the best of the best at one thing. Somebody who can execute.',
	cta: 'Building something with live video, VR, healthcare, cloud infrastructure or AI agents?'
};

export const jobs = {
	title: 'Seven jobs, one company.',
	story: [
		'In December 2018 I showed up to an unpaid internship at a medical VR startup, in a full suit and tie. Everyone else was in jeans. That company is Immertec. We stream live surgery, so a surgeon can learn a procedure without flying across the country to watch it. I never left.',
		'Nobody planned what happened next. It was a startup, things needed doing, and I said yes.'
	]
};

// Each fact leads with its figure, so the section can be read in a glance.
// `figure` is the final text; `count` says how to animate it where a variant counts up.
export const proof = [
	{
		label: 'Compliance',
		figure: 'SOC 2 Type II',
		text: 'I took the company from no cloud at all to SOC 2 Type II and HIPAA-compliant production. We passed the audits in 2022 and 2024, with zero incidents.'
	},
	{
		label: 'Cloud',
		figure: '99.9%',
		count: { to: 99.9, decimals: 1, suffix: '%' },
		text: 'I moved everything we had from AWS to Google Cloud, on my own, in six months, and kept 99.9% uptime the whole way.'
	},
	{
		label: 'Funding',
		figure: '$2.5M+',
		count: { to: 2.5, decimals: 1, prefix: '$', suffix: 'M+' },
		text: 'I co-wrote the NIH proposals that brought in more than $2.5 million, from the budget to the commercialization plan, and my technical work backed more than $30 million in fundraising.'
	},
	{
		label: 'Research',
		figure: '98×',
		count: { to: 98, suffix: '×' },
		text: 'My name is on three granted patents, three more filed, and a published paper. One of the patents made 4K VR video 98 times faster.'
	}
];

// The team fact has a link in it, so each page writes its sentence itself.
export const team = { label: 'Team', figure: '11 → 1', href: '/projects/lgtm-studio' };

export const beliefs = [
	{
		title: 'Give value, and it comes back.',
		text: 'I don’t start with “what’s in it for me.” I start with what actually helps the person in front of me, and the rest follows. It works the same way with people: when someone backs me, I back them, and I don’t forget it. If something I built helps anyone, I’ve done my job.'
	},
	{
		title: 'I’d rather ask forgiveness than permission.',
		text: 'When something is broken and the room is stuck deciding, I’ll make the call. If I’m wrong, it’s mine, and I’ll say so. Then I hand it to the right people to fix it properly. Waiting for everyone to agree costs more than most mistakes do.'
	},
	{
		title: 'Work on what can be done, and decide on the facts.',
		text: 'When working a problem, I decide on the next move, not the ten what-ifs. Rather than focusing on things outside our control, I gather evidence first to decide on the facts. How people feel doesn’t matter; facts do. Here’s the situation, here’s the call, let’s do it.'
	},
	{
		title: 'Say it straight, and aim it at the problem.',
		text: 'I work best with people who bring conflict to the table early and plainly. Disagree with me. Push back hard. Just aim it at the problem, never at the person, and I’ll do the same.'
	}
];

export const more = [
	{
		href: '/story',
		name: 'My story',
		text: 'How I got here, from a turtle on a school computer to an operating room at six in the morning.'
	},
	{ href: '/experience', name: 'Experience', text: 'Everything I’ve done, role by role.' },
	{
		href: '/projects',
		name: 'Projects',
		text: 'What I build for myself, a lot of it on hardware in my house.'
	},
	{ href: '/blog', name: 'Blog', text: 'How I think, one story at a time.' }
];

export const closing = 'Starting something new? I’m always happy to talk it through.';

/** My first day at Immertec, for anything that counts time since. */
export const started = new Date('2018-12-18T00:00:00-05:00');

// What I was responsible for, as short labels, oldest first. A duty either
// names the roles that carried it, and stays while any of them is held, so it
// moves with the work and not with the title; or it names the years I did it
// (`to: null` means I still do), for the work no title covered.
/** @type {({label: string, roles: string[]} | {label: string, from: number, to: number | null})[]} */
export const duties = [
	{
		label: 'Logins and SSO',
		roles: ['network-security', 'compliance', 'systems-engineer']
	},
	{ label: 'Device management', roles: ['network-security'] },
	{ label: 'Security policy', roles: ['network-security', 'compliance'] },
	{ label: 'Recording surgery in the OR', from: 2019, to: 2022 },
	{ label: 'Pitch decks', from: 2019, to: 2023 },
	{ label: 'Term sheets and financials', from: 2019, to: 2019 },
	{ label: 'Product design', roles: ['product-manager'] },
	{ label: 'An international dev team', roles: ['product-manager'] },
	{ label: 'Customer support', from: 2020, to: 2022 },
	{ label: 'Apps and backends', roles: ['software-dev', 'systems-engineer'] },
	{ label: 'Video hardware', roles: ['software-dev', 'systems-engineer'] },
	{ label: 'Infrastructure as code', roles: ['devops', 'systems-engineer'] },
	{ label: 'Deploy pipelines', roles: ['devops', 'systems-engineer'] },
	{ label: 'SOC 2 and HIPAA', roles: ['compliance'] },
	{ label: 'Audits', roles: ['compliance'] },
	{ label: 'Contract review', from: 2022, to: null },
	{ label: 'R&D with the CTO', roles: ['program-manager'] },
	{ label: 'Patents and grants', roles: ['program-manager'] },
	{ label: 'Technical guidance', roles: ['systems-engineer'] }
];

// One short beat a year: why the pile grew. DRAFTS, for the owner to
// rewrite in their own words.
/** @type {Record<number, string>} */
export const yearBeats = {
	2019: 'Hired for the network. Then the OR, and the raise.',
	2020: 'We needed a product. Then software.',
	2021: 'We needed real infrastructure.',
	2022: 'We needed SOC 2, and someone to read contracts.',
	2023: 'The CTO needed someone to run R&D.',
	2024: 'Audit year again. No more pitch decks.',
	2025: 'Software and cloud became one job.',
	2026: 'Still all of it.'
};
