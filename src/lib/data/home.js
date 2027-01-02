// The homepage's words and its timeline.
import { experience } from './experience.js';
import { yearByYear } from '../utils/timeline.js';

/** The roles told one year at a time, oldest first. */
export function homeYears(today = new Date()) {
	return yearByYear(experience[0].roles, today);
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

export const intro = {
	board:
		'The following is a list of increasingly unsuccessful attempts to describe what I do for a living.'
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
	estimate: 'Answer: Usually, I figure it shouldn’t take too long.',
	products:
		'I’ve spent the last eight years helping build a company from the inside. On the side, I’m taking everything I’ve learned and building products of my own.',
	closing: 'We’ll see how that goes...'
};

// The owner's own principles, worded with him. The text plays it straight and
// the note gets the joke. The facts match the Story and Experience pages.
/** @type {{title: string, text: string, note?: string}[]} */
export const principles = [
	{
		title: 'Results count. Hours don’t.',
		text: 'I don’t believe in nine to five. I believe in getting the work done. Whether it takes you twenty minutes or twenty hours is beside the point.',
		note: 'Well, it would take twenty minutes if you didn’t pile up sixty times the work.....'
	},
	{
		title: 'Honesty isn’t optional.',
		text: 'Whenever a deployment failed, I’d say “I think it’s my fault.” Even when it wasn’t. Eventually everyone else just started saying “I blame Kunal.” It’s a good joke. It also put me in the middle of everything that broke.',
		note: 'I still blame Kunal.'
	},
	{
		title: 'Decisions must be made, and owned.',
		text: 'A database query was taking everything down and the room was stuck. I made the call to roll back, and we were up in ten minutes. If it had gone wrong, that was mine too.'
	},
	{
		title: 'Disagreement belongs in the room.',
		text: 'If you think I’m wrong, say it there, while it’s still cheap to fix. Go after the problem as hard as you want. Leave the person out of it.',
		note: 'And then you spend ten hours with ChatGPT psychoanalyzing the argument...'
	},
	{
		title: 'Nothing should depend on me.',
		text: 'I set up our first cloud environment, and other engineers expanded it as the company grew. If it only works when I’m around, it isn’t finished.',
		note: 'You do realize it has been eight years....'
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
