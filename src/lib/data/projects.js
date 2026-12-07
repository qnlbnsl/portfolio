/**
 * The portfolio: the day job and personal projects. Posts point here through their
 * `project` field, so a project page can list everything written about it.
 *
 * @typedef {'work' | 'personal'} ProjectGroup
 * @typedef {'live' | 'building' | 'ongoing' | 'rest'} ProjectStatus
 *
 * @typedef {object} Project
 * @property {string} id - The /projects/<id> address.
 * @property {string} name
 * @property {ProjectGroup} group
 * @property {string} tagline - One sentence: what it is.
 * @property {ProjectStatus} status - Drives the dot color on the status chip.
 * @property {string} statusLabel - What the chip says.
 * @property {string} period
 * @property {string} role
 * @property {string[]} summary - Paragraphs for the project page.
 * @property {string[]} learned - What the work taught, one line each.
 * @property {string[]} stack
 * @property {boolean} [home] - Shown in the home page's list.
 * @property {{label: string, href: string}[]} [links]
 * @property {Picture[]} [media] - The first one leads the project page and is
 *   the small picture in a list.
 *
 * @typedef {object} Picture
 * @property {string} id - `<project>/<name>`, as listed in `media.json`. The
 *   original goes in `media/<project>/`; `make images` writes the rest.
 * @property {string} alt - What the picture shows, for someone who cannot see it.
 * @property {string} caption - One line printed under it.
 */

/** @type {Project[]} */
export const projects = [
	{
		id: 'immertec',
		name: 'Immertec',
		group: 'work',
		tagline:
			'Bringing a live operating room to physicians in other places, through immersive video.',
		status: 'ongoing',
		statusLabel: 'Day job',
		period: '2018 — today',
		role: 'Systems engineer; program manager for R&D. Earlier: product, infrastructure, security.',
		summary: [
			'Immertec streams live surgical cases so physicians can learn from a procedure without traveling to it. I joined at the end of 2018 on the network and security side and have since worked across the product: the cart in the operating room, the software, the cloud platform, and the research program.',
			'The platform is a team effort, and how it works is the company’s to tell. This page stays general on purpose; the roles are on the Experience page.'
		],
		learned: [
			'Technology is easier to judge when you are standing in the room where it is used.',
			'Each role started as a question the last one could not answer.',
			'Security and privacy hold when they are part of the day-to-day systems, not a document beside them.'
		],
		stack: ['TypeScript', 'Go', 'C++', 'Python', 'Terraform', 'Google Cloud'],
		links: [{ label: 'Experience and roles', href: '/experience' }]
	},
	{
		id: 'alice',
		name: 'Alice',
		group: 'personal',
		tagline:
			'A room assistant for my house that listens first and only speaks when it has earned it.',
		status: 'building',
		statusLabel: 'Building',
		period: '2023 — today',
		role: 'Hardware, firmware, speech pipeline.',
		summary: [
			'ALICE started in 2023 as a local voice assistant and stalled on the three problems every talking assistant hits: has he stopped speaking, is he talking to me, and which device should answer.',
			'The second attempt removes the reply. Microphone arrays in each room record and transcribe; a search layer lets my agents ask what was said. The voice comes back later, behind a wake word, once listening is boring.',
			'The room device is a Raspberry Pi Zero 2 W under a four-microphone board. Most of the recent work has been at the bench: getting raw microphones and the LED ring at the same time, and measuring whether steering the microphones is worth building.'
		],
		learned: [
			'Deleting the reply path deleted the three hardest problems.',
			'Steering the microphones only pays when you interrupt the device mid-sentence: 38% fewer wrong words in that case, nothing in a quiet room.',
			'Measure the GPU before planning around it. The model with “3B” in its name needed about 13 GB.'
		],
		stack: ['Raspberry Pi', 'XMOS', 'Whisper', 'pyannote', 'Postgres + pgvector', 'Python'],
		home: true,
		links: [{ label: 'The 2023 ALICE on GitHub', href: 'https://github.com/qnlbnsl/A.L.I.C.E' }]
	},
	{
		id: 'enkra',
		name: 'Enkra',
		group: 'personal',
		tagline: 'A budgeting app for iPhone: a budget that keeps itself.',
		status: 'building',
		statusLabel: 'Building',
		period: '2026',
		role: 'Designed and built it on my own.',
		summary: [
			'Enkra is a budgeting app for iPhone. I built it for myself first, and I built it alone.',
			'How it works stays private for now, so this page is general on purpose.'
		],
		learned: [
			'A hosted test bill is a design constraint, not an afterthought.',
			'“Works on dev” has to mean deployed to dev, not merged.',
			'A screenshot test can pass while the screen is blank. Someone has to read the pictures.'
		],
		stack: ['React Native', 'Swift', 'Go'],
		home: true
	},
	{
		id: 'lgtm-studio',
		name: 'LGTM Studio',
		group: 'personal',
		tagline: 'A workspace for leading a team of coding agents instead of babysitting one.',
		status: 'building',
		statusLabel: 'Building',
		period: '2026',
		role: 'Product, design direction, and the engine.',
		summary: [
			'I run several coding agents in parallel most days. LGTM Studio is the app for following and steering a team of them: a repository holds projects, each project has one lead conversation, a board shows what the team is working on, and requests that need me arrive in one place.',
			'The engine was built in two days by agents from two vendors. Each unit had a builder, a test writer from the other vendor, and a review by the vendor that did not build it.',
			'The product around the engine is being designed one rejected mock at a time.'
		],
		learned: [
			'5,762 passing tests said nothing about the first real reply, which arrived as “P”, “INE”, “APPLE”.',
			'Cap the total number of reviewers, not only how many run at once.',
			'Cards on cards on cards are easy to make. The working screen is a conversation and a list.'
		],
		stack: ['TypeScript', 'Agent Client Protocol'],
		home: true,
		media: [
			{
				id: 'lgtm-studio/board',
				alt: 'LGTM Studio with a project open. A board of work items in three columns fills the middle. On the right, the project lead’s conversation lists three requests, each with buttons to allow or deny it.',
				caption: 'A project’s board, with its lead’s conversation beside it. The data is a sample.'
			},
			{
				id: 'lgtm-studio/requests',
				alt: 'The home screen of LGTM Studio: a table of six requests from agents, with each request’s type, repository, project, stage, agent and waiting time.',
				caption: 'Every request that needs me, from every project, in one list.'
			},
			{
				id: 'lgtm-studio/conversation',
				alt: 'A conversation with a build lead agent. It reports how it split the work, then asks where an agent’s thread should open, with buttons to accept or deny its suggestion.',
				caption: 'A lead reports, asks one question, and waits for the answer.'
			}
		]
	},
	{
		id: 'lgtm-kitchen',
		name: 'LGTM Kitchen',
		group: 'personal',
		tagline: 'A comedy cooking channel. Less measuring, more messing around.',
		status: 'building',
		statusLabel: 'Pre-production',
		period: '2026',
		role: 'Cook, host, editor.',
		summary: [
			'I love cooking for guests. The channel puts the viewer in the guest’s seat: someone cooks, unbothered, argues with a recipe, and every episode ends in a verdict.',
			'The idea came from Indian cooking channels whose measurements did not survive an American kitchen, and from the chef’s smile in the burger scene in The Menu.',
			'Before filming anything I ran it through the same validation I use before building software. The rule I set is twenty videos, then judge.'
		],
		learned: [
			'Write down what would prove the idea wrong before researching it.',
			'Research corrected two things I believed about the field, including that “cook without recipes” was empty space.',
			'The real test is behavior: videos 16 to 20 have to average twice the views of videos 1 to 5.'
		],
		stack: ['YouTube', 'A kitchen'],
		home: true
	},
	{
		id: 'hermes',
		name: 'Hermes',
		group: 'personal',
		tagline:
			'An org chart made of agents: chiefs that own a function and delegate legwork to workers.',
		status: 'ongoing',
		statusLabel: 'Running',
		period: '2026',
		role: 'Operator and platform engineer.',
		summary: [
			'Hermes is the self-hosted agent stack that runs errands for my projects. A chief owns one kind of work. Workers do bounded jobs for a chief: search, read a page, draft a reply.',
			'Every worker has its own identity and budget, and every tool call is checked against the job it was given. Two jobs on the same worker cannot read each other’s links.',
			'It runs on one box at home with real credentials and real dollar limits.'
		],
		learned: [
			'2,899 passing unit tests and the workers had zero tools, because two names for the same operation did not match.',
			'Check the queue depth, not the health endpoint. The second process is the one nobody watches.',
			'Audit the machine, not your own reports about the machine.'
		],
		stack: ['Python', 'Postgres', 'LiteLLM', 'Docker']
	},
	{
		id: 'homelab',
		name: 'Homelab',
		group: 'personal',
		tagline: 'The rack at home that everything else runs on.',
		status: 'ongoing',
		statusLabel: 'Running',
		period: 'Ongoing',
		role: 'The whole IT department.',
		summary: [
			'A Proxmox cluster, a segmented network, a reverse proxy at the edge, and a GPU shared between a media server and my speech experiments. It hosts my test runners, the agent stack, and whatever I am curious about that month.',
			'It is also where I practice the unglamorous half of engineering: finding out which of two plausible explanations is the true one.'
		],
		learned: [
			'A device that answers ping is reachable, not healthy.',
			'A routing rule that works for ping can still fail for traffic a container forwards.',
			'Lessons that live in one person’s memory get relearned. Write them down as procedures.'
		],
		stack: ['Proxmox', 'UniFi', 'Traefik', 'Docker', 'Linux']
	},
	{
		id: 'playwright-human',
		name: 'playwright-human',
		group: 'personal',
		tagline:
			'Human cadence for recorded browser demos: curved pointer travel, pauses, off-center clicks.',
		status: 'rest',
		statusLabel: 'Finished',
		period: '2026',
		role: 'Author.',
		summary: [
			'A demo film where the cursor teleports looks fake. This small layer on top of Playwright moves the pointer like a hand, pauses where a person would, and types with the rhythm of punctuation.',
			'It began inside another project and was pulled out so it could be handed to anyone who records demos. It refuses to type a newline, because a typed newline is an Enter keypress.'
		],
		learned: [
			'The original “never presses Enter” test only checked for key presses. A typed newline got through.',
			'A tool is not shareable until it stands outside the project it grew in.'
		],
		stack: ['TypeScript', 'Python', 'Playwright'],
		media: [
			{
				id: 'playwright-human/pointer-trail',
				alt: 'Two copies of a small comment form, with every pointer event drawn as a dot. On the left, Playwright’s own click: a few dots joined by straight lines. On the right, the same four clicks through playwright-human: dozens of dots along bent paths.',
				caption:
					'The same four clicks, twice. Each dot is a pointer event the page received; each ring is a click.'
			}
		]
	}
];

/** @type {{id: ProjectGroup, title: string, intro: string}[]} */
export const projectGroups = [
	{
		id: 'work',
		title: 'Work',
		intro: 'The day job, since 2019.'
	},
	{
		id: 'personal',
		title: 'Personal projects',
		intro: 'Things I build for myself.'
	}
];

/** @param {string} id */
export function getProject(id) {
	return projects.find((project) => project.id === id);
}
