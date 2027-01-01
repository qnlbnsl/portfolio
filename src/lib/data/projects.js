import {
	cloudMigration,
	localRecorder,
	medopticCart,
	platformMigration,
	videoPipelines
} from './experience.js';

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
 * @property {string} title - The story headline.
 * @property {ProjectGroup} group
 * @property {string} tagline - Opening lines for the story.
 * @property {ProjectStatus} status - Drives the dot color on the status chip.
 * @property {string} statusLabel - What the chip says.
 * @property {string} period
 * @property {string} role
 * @property {string[]} summary - Paragraphs for the project page.
 * @property {string[]} learned - What the work taught, one line each.
 * @property {{figure: string, label: string}[]} [figures] - The numbers, before the
 *   detail. The first one also shows in the projects list.
 * @property {string[]} [built] - What I built, at résumé detail.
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
		title: 'Where do you put a camera in an operating room?',
		tagline:
			'I need the doctor watching from a thousand miles away to see what the surgeon sees. I’d also like to stay out of the surgeon’s way.',
		status: 'ongoing',
		statusLabel: 'Day job',
		period: '2018 — today',
		role: 'Systems engineer; program manager for R&D. Earlier: product, infrastructure, security.',
		summary: [
			'We built a way for physicians to watch a procedure live in a headset or on a screen, ask the surgeon a question and hear the answer while it’s still relevant.',
			'I joined Immertec in 2018 to work on network security. Standing in the operating room, I got to see which views mattered to a physician and where a camera cart would get in everybody’s way.',
			'One of my first jobs was to make sure the stream worked during surgery. Years later, I was co-writing proposals to study how much physicians learned from watching it.'
		],
		figures: [
			{ figure: '98×', label: 'faster 4K VR video with technology we patented' },
			{ figure: '100+', label: 'viewers on one live surgery stream' },
			{ figure: '1,200+', label: 'cloud resources, all in Terraform' },
			{ figure: '0', label: 'incidents across two SOC 2 Type II audits' }
		],
		built: [
			'A live surgery streaming platform with three modes: live operating-room streaming to VR and 2D with conferencing and annotation, a presenter mode on MPEG-DASH, and recording only.',
			'The media layer: a WebRTC SFU on MediaSoup, TURN servers, and a GPU cloud recorder in C++ that encodes HEVC on NVIDIA hardware.',
			localRecorder,
			videoPipelines,
			platformMigration,
			cloudMigration,
			'I handled the engineering side of our SOC 2 Type II audits. We completed them in 2022 and 2024.',
			medopticCart,
			'I’m a co-inventor on three granted patents. The proposals I co-wrote brought in more than $2.5 million from the NIH.'
		],
		learned: [],
		stack: ['TypeScript', 'Go', 'C++', 'Python', 'Terraform', 'Google Cloud'],
		links: [{ label: 'Experience and roles', href: '/experience' }]
	},
	{
		id: 'enkra',
		name: 'Enkra',
		group: 'personal',
		title: 'What if my budget could actually tell me no?',
		tagline:
			'I can ignore a spending alert. It’s a little harder to ignore an iPhone that won’t let me open the app I was about to spend money in.',
		status: 'building',
		statusLabel: 'Building',
		period: '2026',
		role: 'Designed and built it on my own.',
		summary: [
			'Enkra is a budgeting app for iPhone. It reads your real bank transactions, sorts the spending into your own categories, and when a category’s budget is gone, it locks the apps you would spend it in, using Apple’s Screen Time controls. It started life as DopeLock.',
			'I built it for myself first, and I built it alone, with a team of AI agents doing the volume and me deciding what counts as done. Most of what I learned is about proving that the work is actually done.'
		],
		figures: [
			{ figure: '1,034', label: 'behaviors in a machine-checked catalog of what the app must do' },
			{
				figure: '74 / 76',
				label: 'requirements graded end to end on the simulator; the last two need a real phone'
			},
			{ figure: '134', label: 'outcomes in one test plan for racing payment webhooks' }
		],
		built: [
			'Bank data through Plaid, mapped onto categories the user defines, and app locking through Apple’s Screen Time and FamilyControls when a category runs out.',
			'A backend in tiers: Firebase Functions as the trusted gateway (sign-in, App Check, rate limits, webhooks), and Go services on Cloud Run for budget math, bank sync, a PostgreSQL ledger and card lifecycle.',
			'Card authorization against a server-side ledger, so a purchase can be approved or declined by the budget rules as it happens, not just tracked afterwards.',
			'Protobuf-first contracts, generated into the Expo app, the Go services and the gateway; infrastructure in Terraform.',
			'A behavior catalog: every rule the app must keep, linked to the code and the tests that prove it, and reviewed by agents against the live code.',
			'Its own CI on hardware at home, after one day of hosted test runs cost $15.80 and hit the account’s spending limit.'
		],
		learned: [
			'A hosted test bill is a design constraint, not an afterthought.',
			'“Works on dev” has to mean deployed to dev, not merged.',
			'A screenshot test can pass while the screen is blank. Someone has to read the pictures.'
		],
		stack: ['Swift', 'Expo', 'Go', 'Firebase', 'PostgreSQL', 'Plaid', 'Terraform'],
		home: true
	},
	{
		id: 'lgtm-studio',
		name: 'LGTM Studio',
		group: 'personal',
		title: 'I asked LGTM Studio to draw itself.',
		tagline:
			'I wanted to redesign an app I’d already built. Could a team of AI agents give me a drawing I could edit and a working preview to compare it with?',
		status: 'building',
		statusLabel: 'Building',
		period: '2026',
		role: 'Product, design direction, and the engine.',
		summary: [
			'I’m building LGTM Studio so I can take a product from an idea to something I can put in somebody’s hands. I tried it on Studio itself. One team of agents built the shared pieces. Three teams split up the screens. Other agents opened the previews in a browser and sent back anything that needed work.',
			'I got an editable drawing and a working set of sample pages. Then I wanted to get in there and change things myself. I can split the code into separate pieces, give each agent its own copy and review the changes before we merge. Try doing that with a drawing. If I move a button while an agent changes the label, which copy do we keep?',
			'So I tried sharing one drawing between three copies of the OpenPencil editor on my machine. Each could undo its own work. Getting agents and my desktop to do that together is the next part.'
		],
		learned: [
			'Two designers can pick different widths for the same button. All three editors can agree on the result and the button can still be the wrong size.',
			'I asked Studio to turn its own screens into editable designs. When I opened the result in another checkout, the drawing was intact but Studio wouldn’t load it. Two files describing the design had changed.',
			'When I have agents redraw an app, I want them to start with the pieces that show up everywhere. Otherwise I’ve got several agents figuring out the same button.'
		],
		built: [
			'Studio can start from an existing app, make sample pages and turn them into an editable design. When the app changes, it can keep the work that still checks out.',
			'For the engine I paired builders from one AI provider with testers and reviewers from another. For the design work I wanted to see the actual screens, so the browser checks the saved version a reviewer will open.',
			'The app around it: repositories that hold projects, one lead conversation per project, a board of what the team is doing, and one inbox for every request that needs me.'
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
		id: 'hermes',
		name: 'Hermes OS',
		group: 'personal',
		title: 'Should my AI agents be allowed to spend my money?',
		tagline:
			'An agent can finish its job in a minute and leave an ad running for a month. I’d like a say in that.',
		status: 'ongoing',
		statusLabel: 'Running',
		period: '2026 — today',
		role: 'Product and engineering.',
		summary: [
			'In LGTM Studio, I can give an agent a piece of software to build. In Hermes OS, I can give one a job in marketing and another a job in finance. They run on a server in my house.',
			'Say I ask for a little research. An agent can send a worker to read a page, ask another to compare alternatives and bring the result back to me. With the voice bridge, I can ask the question out loud and hear the answer when it’s ready.',
			'The question I kept coming back to was what happens between “that looks good” and somebody actually spending my money.'
		],
		built: [
			'Agents responsible for a business function can delegate smaller jobs to workers with their own budgets and permissions.',
			'A dashboard shows what the agents did and which decisions need my approval. I can pause an individual department, including its scheduled work.',
			'Every action is checked against the permissions I’ve given that agent, and I can take one away at any time. If Hermes can’t tell whether an agent is paused, it treats it as paused.',
			'My approval only covers the terms I saw. If the price or the ad changes, it has to ask again.',
			'A record of what each agent did, who it was for and what came back, with passwords and keys left out.',
			'A voice bridge lets my personal agent ask another agent a question and speak the answer. I connected a Raspberry Pi bench client to it.'
		],
		learned: [
			'I once had 2,899 passing tests and workers with no tools. Two parts of the system had different names for the same operation.',
			'An agent can finish its job in a minute and leave an ad running for a month.',
			'When I ask what needs my attention, I’d like an answer that fits on one screen.'
		],
		links: [
			{ label: 'How I built the room device', href: '/projects/alice' },
			{ label: 'The software team in LGTM Studio', href: '/projects/lgtm-studio' }
		],
		stack: ['Python', 'Postgres', 'LiteLLM', 'Docker']
	},
	{
		id: 'alice',
		name: 'Alice',
		group: 'personal',
		title: 'Alice, I wasn’t talking to you.',
		tagline:
			'I want to interrupt my voice assistant without giving everybody on TV the same privilege.',
		status: 'building',
		statusLabel: 'Building',
		period: '2023 — today',
		role: 'Hardware, firmware and speech software.',
		summary: [
			'I taught myself Python building Alice in 2023. She had eight microphones, ran entirely at home and could look up a research paper. Working out whether I was talking to her in the first place was a little more complicated.',
			'The next version became Hermes Satellite. It’s a Raspberry Pi with four microphones, a speaker and a ring of lights. On the bench I can press Enter, ask my agent in Hermes OS a question and hear the answer.',
			'The TV and I both sound like people. So I decided that when I say “Alice”, the speaker should keep listening in the direction I spoke from until we’re done.',
			'I split that work across teams of AI agents. One took the change from the XMOS firmware through to the voice app. Another built a stand-in server and a way to play out conversations. We could test what happens when I interrupt an answer, mute the microphones or lose the connection.',
			'The real test started when the firmware went onto the Raspberry Pi’s audio board. The chip reported that it held the direction and released it. That tells me the switch works. It doesn’t tell me how many words Alice will get right with the TV on.'
		],
		built: [
			'The original Alice used Whisper for transcription, Mixtral for replies and local text to speech. I added research paper retrieval with LlamaIndex and Qdrant.',
			'I modified the firmware and control software so I could read all four microphones together and keep the lights working.',
			'I may have overengineered the part where I measure the distance to a phone. The phone chirps, Satellite chirps back and both record it. The timing math worked on simulated audio. I still need to try it with a real phone.',
			'My contributions to the Satellite1 firmware, audio processing and documentation were merged upstream.'
		],
		learned: [
			'When the device talked over me, a simple beam made fewer transcription errors than the more complicated adaptive one.',
			'One quiet recording got worse by two words. That was enough to fail the rule I’d written before I started.',
			'The original plan let the server decide when Alice should quiet down. The speaker already knows when it’s heard its name. Why wait for a round trip?'
		],
		stack: ['Raspberry Pi', 'XMOS', 'Whisper', 'Python', 'WebRTC'],
		links: [
			{ label: 'The agents behind the voice', href: '/projects/hermes' },
			{ label: 'The 2023 Alice on GitHub', href: 'https://github.com/qnlbnsl/A.L.I.C.E' },
			{
				label: 'My pull requests to Satellite1',
				href: 'https://github.com/FutureProofHomes/Satellite1-ESPHome/pulls?q=author:qnlbnsl'
			}
		]
	},
	{
		id: 'homelab',
		name: 'Homelab',
		group: 'personal',
		title: 'The dryer had the outlet I needed.',
		tagline:
			'There’s a server rack in my laundry room. It runs my tests, my AI agents and, occasionally, an experiment that needs the same GPU as my media server.',
		status: 'ongoing',
		statusLabel: 'Running',
		period: 'Ongoing',
		role: 'The whole IT department.',
		summary: [
			'A Proxmox cluster, a segmented network, a reverse proxy at the edge, and a GPU shared between a media server and my speech experiments. It hosts my test runners, the agent stack, and whatever I am curious about that month.',
			'It is also where I practice the unglamorous half of engineering: finding out which of two plausible explanations is the true one.'
		],
		figures: [
			{ figure: '72 GB', label: 'of GPU memory across three RTX 3090s' },
			{
				figure: '93%',
				label: 'less time to stand up a Kubernetes cluster: 2.5 hours to 10 minutes'
			},
			{ figure: '92 TB', label: 'of distributed storage' },
			{ figure: '152', label: 'devices in the house, on 67 automations' }
		],
		built: [
			'A GPU cluster of three RTX 3090s on 10 GbE, running FLUX.1 image generation and local language models.',
			'A three-node Proxmox cluster with high availability, Ceph storage, GPU passthrough, TrueNAS and UniFi networking.',
			'Custom cloud-init images (libguestfs and virt-customize) that cut a three-node Kubernetes deployment from 2.5 hours to 10 minutes, and Docker Swarm across six nodes on 92 TB of iSCSI, MinIO and NFS storage.',
			'Home Assistant across 152 devices on Zigbee, Z-Wave, Wi-Fi and Thread: 67 automations at a 99.2% success rate, 12 custom ESPHome devices, and grid use down 49%.',
			'An email triage pipeline: n8n takes mail in and cleans it, a Go service stores it, an AI sorts it, urgent mail reaches my phone, and the rest arrives as one digest every morning.',
			'Self-hosted CI runners for my own projects.'
		],
		learned: [
			'A device that answers ping is reachable, not healthy.',
			'A routing rule that works for ping can still fail for traffic a container forwards.',
			'Lessons that live in one person’s memory get relearned. Write them down as procedures.'
		],
		stack: ['Proxmox', 'Ceph', 'Kubernetes', 'Docker', 'UniFi', 'Traefik', 'Home Assistant']
	},
	{
		id: 'ultrasound',
		name: 'Ultrasound portraits',
		group: 'personal',
		title: 'Can I get a portrait out of a 4D ultrasound?',
		tagline:
			'I tried generating a picture of what a baby might look like from a scan. Then I had to figure out who was next in line for the GPU.',
		status: 'rest',
		statusLabel: 'Shelved',
		period: 'Prototype',
		role: 'The model work and the GPU pipeline.',
		summary: [
			'A prototype: take a 4D ultrasound scan and generate a picture of what the baby might look like.',
			'The interesting part was the plumbing. Image generation is slow and needs a GPU, so requests and the machines that answer them had to be kept apart.'
		],
		learned: [
			'Put a queue between the request and the GPU, and the web service never has to hold a long job open.'
		],
		built: [
			'Stable Diffusion with custom LoRA weights trained for the ultrasound-to-portrait task.',
			'A distributed GPU pipeline: RabbitMQ hands out jobs, and Kubernetes scales workers across several AI servers.'
		],
		stack: ['Stable Diffusion', 'LoRA', 'RabbitMQ', 'Kubernetes', 'Python']
	},
	{
		id: 'playwright-human',
		name: 'playwright-human',
		group: 'personal',
		title: 'Nobody moves a mouse like that.',
		tagline: 'I was recording browser demos with Playwright. The cursor kept teleporting.',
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
	},
	{
		id: 'open-source',
		name: 'Upstream fixes',
		group: 'personal',
		title: 'I had to fix it on my end anyway.',
		tagline:
			'A few changes I sent back to the people who make the voice board I use for Alice and the search software I work with.',
		status: 'ongoing',
		statusLabel: 'Ongoing',
		period: 'Ongoing',
		role: 'Contributor.',
		summary: ['Fixes I’ve had merged into open-source projects I use.'],
		learned: [],
		built: [
			'Satellite1 (FutureProofHomes): merged pull requests to the ESPHome firmware, the XMOS audio pipeline and the documentation of a local-first voice assistant board.',
			'Trieve: merged pull requests fixing its OpenAPI spec and its Docker setup.'
		],
		stack: ['ESPHome', 'XMOS', 'Docker', 'OpenAPI'],
		links: [
			{
				label: 'Satellite1 pull requests',
				href: 'https://github.com/FutureProofHomes/Satellite1-ESPHome/pulls?q=author:qnlbnsl'
			},
			{
				label: 'Trieve pull requests',
				href: 'https://github.com/devflowinc/trieve/pulls?q=author:qnlbnsl'
			}
		]
	},
	{
		id: 'lgtm-kitchen',
		name: 'LGTM Kitchen',
		group: 'personal',
		title: 'How much is “a little bit” exactly?',
		tagline:
			'I love cooking for people. I also have a few questions for the people writing the recipes. So I’m working on a cooking show.',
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
	}
];

/** @type {{id: ProjectGroup, title: string, intro: string}[]} */
export const projectGroups = [
	{
		id: 'work',
		title: 'Work',
		intro: 'I started here as an unpaid intern in 2018.'
	},
	{
		id: 'personal',
		title: 'Personal projects',
		intro: 'Some of these I’d like to turn into businesses. One of them took the dryer’s spot.'
	}
];

/** @param {string} id */
export function getProject(id) {
	return projects.find((project) => project.id === id);
}
