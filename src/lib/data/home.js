// The homepage and earlier design variants share the introduction and timeline.
import { experience } from './experience.js';
import { buildTimeline, yearByYear } from '../utils/timeline.js';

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
// The indented ones are jokes: after the first, each answers the work above it. They stay
// within the board's 25 flaps, and the last title is always the real one, since
// it's all that shows without JavaScript or with reduced motion.
// prettier-ignore
export const titles = [
		'overdressed intern', // the full suit and tie, Dec 2018
	'network security engineer',
		'password reset hotline',
	'product manager',
		'human tripod', // recording surgery in the OR
	'full-stack developer',
		'I blame Kunal',
	'DevOps engineer',
		'Terraform therapist',
	'compliance officer',
		'definitely not a lawyer', // contract review
	'program manager',
		'patent guru',
		'AI babysitter', // teams of agents
	'systems engineer'
];

/** @param {string} period - for example "Jan 2019 - Jan 2022" or "Oct 2025 - Present" */
export function years(period) {
	const [start, end] = period.split(' - ');
	const from = start.match(/\d{4}/)?.[0] ?? '';
	const to = end === 'Present' ? 'today' : (end.match(/\d{4}/)?.[0] ?? '');
	return from === to ? from : `${from} — ${to}`;
}

export const intro = {
	greeting: 'Hi. I’m Kunal. Welcome.',
	board:
		'The following is a list of increasingly unsuccessful attempts to describe what I do for a living.',
	titles:
		'At Immertec, we built a way for doctors to watch a live surgery from thousands of miles away and talk to the surgeon as it happens.',
	// The old saying, whole. Pages that animate it strike through the middle.
	jack: [
		'A jack of all trades is ',
		'a master of none, but',
		' oftentimes better than a master of one.'
	],
	work: 'Some days I was in the operating room figuring out where the cameras should go. Other days I was working with our team on the software that carried the video, or working out how we’d pay for the research.',
	thesis: 'Somewhere along the way, I stopped thinking about where my job ended.',
	cta: 'Working on something interesting? I’d love to hear about it.'
};

export const opening = {
	hook: 'I have a habit of getting involved in things that are technically none of my business.',
	examples:
		'That’s how a cybersecurity graduate ended up in an operating room at six in the morning and helped develop the technology behind three patents.',
	agents: 'These days I build products with teams of AI agents working in parallel.',
	inbox:
		'I built myself an inbox in LGTM Studio so I can see every decision they’re waiting on me to make.',
	rack: 'It’s why I tried to build a virtual reality headset in college. It’s also why there’s a server rack in my laundry room, right next to the water heater and all the plumbing.',
	dryer: 'The washer and dryer lost that particular argument. I needed the 240\u00a0V outlet.',
	degree:
		'I somehow graduated with a double major in cybersecurity and management information systems. A few weeks later, I was in a hospital in Texas.',
	link: 'it wasn’t because somebody clicked a link they shouldn’t have.',
	surgery:
		'I was standing in an operating room, watching a surgeon perform a cochlear implant while we streamed the whole thing live over the internet.',
	punchline: 'I was there to make sure the link worked.',
	estimate: 'Usually, I figure it shouldn’t take too long.',
	companies:
		'I’ve spent the last eight years helping build a company from the inside. Now I’m taking everything I’ve learned and building companies of my own.',
	closing: 'We’ll see how that goes...'
};

export const lessons = [
	{
		title: 'I can spot a broken link. I can’t tell you why somebody deleted the page.',
		href: '/blog/whose-undo',
		subject: 'LGTM Studio'
	},
	{
		title: 'An average can hide the one failure that matters.',
		href: '/blog/four-microphones-one-voice',
		subject: 'Alice'
	},
	{
		title: 'A limit on concurrency isn’t a budget.',
		href: '/blog/130-reviewers-say-no',
		subject: 'LGTM Studio'
	},
	{
		title: 'The best place to design a product is where somebody uses it.',
		href: '/projects/immertec',
		subject: 'Immertec'
	}
];

export const jobs = {
	title: 'Eight years building Immertec.',
	story: [
		'In December 2018, I showed up to an unpaid internship at a medical startup in a full suit and tie.',
		'Everyone else was in jeans.',
		'I never left.'
	]
};

// Each fact leads with its figure, so the section can be read in a glance.
// `figure` is the final text; `count` says how to animate it where a variant counts up.
export const proof = [
	{
		label: 'Compliance',
		figure: 'SOC 2 Type II',
		text: 'I handled the engineering side of our SOC 2 Type II audits. We passed in 2022 and 2024 with zero incidents.'
	},
	{
		label: 'Cloud',
		figure: '99.9%',
		count: { to: 99.9, decimals: 1, suffix: '%' },
		text: 'I took over our move from AWS to Google Cloud partway through. I simplified the Terraform setup, filled in the gaps and finished the deployment. We kept 99.9% uptime across the six months.'
	},
	{
		label: 'Funding',
		figure: '$2.5M+',
		count: { to: 2.5, decimals: 1, prefix: '$', suffix: 'M+' },
		text: 'I co-wrote the NIH proposals that brought in more than $2.5 million for our research. Our technical work also supported Immertec’s fundraising across multiple rounds.'
	},
	{
		label: 'Research',
		figure: '98×',
		count: { to: 98, suffix: '×' },
		text: 'My name is on three granted patents, three more filed, and a published paper. One of the patents made 4K VR video 98 times faster.'
	}
];

// The team fact has a link in it, so each page writes its sentence itself.
export const team = {
	label: 'Engineering',
	figure: 'Code review',
	leadIn: 'Today I use AI agents to test and review each other’s changes in',
	href: '/projects/lgtm-studio'
};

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
	{
		href: '/experience',
		name: 'Experience',
		text: 'The product, the patents and the work of building a company.'
	},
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
