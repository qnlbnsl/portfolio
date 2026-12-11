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
		tagline:
			'Bringing a live operating room to physicians in other places, through immersive video.',
		status: 'ongoing',
		statusLabel: 'Day job',
		period: '2018 — today',
		role: 'Systems engineer; program manager for R&D. Earlier: product, infrastructure, security.',
		summary: [
			'Immertec streams live surgical cases so physicians can learn from a procedure without traveling to it. I joined at the end of 2018 on the network and security side and have since worked across the product: the cart in the operating room, the software, the cloud platform, and the research program.',
			'The platform is a team effort, and the code is the company’s. Below is my part of it, at the level of my résumé; the roles and the rest are on the Experience page.'
		],
		figures: [
			{ figure: '98×', label: 'faster 4K VR video, from a patent built on my idea' },
			{ figure: '100+', label: 'viewers on one live surgery stream' },
			{ figure: '1,200+', label: 'cloud resources, all in Terraform' },
			{ figure: '0', label: 'incidents across two SOC 2 Type II audits' }
		],
		built: [
			'A live surgery streaming platform with three modes: live operating-room streaming to VR and 2D with conferencing and annotation, a presenter mode on MPEG-DASH, and recording only.',
			'The media layer: a WebRTC SFU on MediaSoup, TURN servers, and a GPU cloud recorder in C++ that encodes HEVC on NVIDIA hardware.',
			'An enterprise Go API with 170+ endpoints and 100+ behavior-driven test scenarios, then a zero-downtime move of its data from Firebase to PostgreSQL.',
			'The move of every cloud system from AWS to Google Cloud, alone, in six phases, holding 99.9% uptime.',
			'SOC 2 Type II and HIPAA, end to end: the policies, the identity stack, the device management and the audits, in 2022 and 2024.',
			'The Medoptic V1 cart that brings the cameras into the operating room, in every contracted location.',
			'The ideas behind three granted patents, and the grant proposals I co-wrote that brought in more than $2.5M from the NIH.'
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
		id: 'enkra',
		name: 'Enkra',
		group: 'personal',
		tagline: 'A budgeting app for iPhone that locks your spending apps when a budget runs out.',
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
		tagline: 'A workspace for leading a team of coding agents instead of babysitting one.',
		status: 'building',
		statusLabel: 'Building',
		period: '2026',
		role: 'Product, design direction, and the engine.',
		summary: [
			'I run several coding agents in parallel most days. LGTM Studio is the app for following and steering a team of them: a repository holds projects, each project has one lead conversation, a board shows what the team is working on, and requests that need me arrive in one place.',
			'The engine was built by agents from two vendors. Each unit had a builder, a test writer from the other vendor, and a review by the vendor that did not build it.',
			'The product around the engine is being designed one rejected mock at a time.'
		],
		learned: [
			'5,762 passing tests said nothing about the first real reply, which arrived as “P”, “INE”, “APPLE”.',
			'Cap the total number of reviewers, not only how many run at once.',
			'Cards on cards on cards are easy to make. The working screen is a conversation and a list.'
		],
		figures: [
			{ figure: '5,762', label: 'passing tests that missed the first real reply' },
			{ figure: '130', label: 'reviewer agents on one build, and why that was too many' },
			{ figure: '2', label: 'AI vendors checking each other’s work' }
		],
		built: [
			'An engine that runs teams of coding agents over the Agent Client Protocol, as a plugin for the Herdr terminal workspace.',
			'A build process where no vendor grades its own work: one builds a unit, the other writes its tests, and the one that did not build it reviews it.',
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
		figures: [
			{ figure: '2,899', label: 'passing unit tests, while the workers had no tools' },
			{ figure: '100%', label: 'of secrets rotated, through OpenBao' }
		],
		built: [
			'Chiefs that own a function and workers that do bounded jobs for them, each worker with its own identity, budget and tool permissions.',
			'A check on every tool call against the job it was given, so two jobs on one worker cannot see each other’s data.',
			'Secrets in OpenBao, real TLS rotation, and a worker that can drive a real browser.',
			'Watches that report to me, and chiefs that ask before they post anything in my name.'
		],
		learned: [
			'2,899 passing unit tests and the workers had zero tools, because two names for the same operation did not match.',
			'Check the queue depth, not the health endpoint. The second process is the one nobody watches.',
			'Audit the machine, not your own reports about the machine.'
		],
		stack: ['Python', 'Postgres', 'LiteLLM', 'Docker']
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
			'The room device is called Satellite: a Raspberry Pi under FutureProofHomes’ Satellite1 board, with four microphones and an XMOS audio chip. Most of the recent work has been at the bench: getting raw microphones and the LED ring at the same time, measuring whether steering the microphones is worth building, and moving the voice processing onto the chip itself.'
		],
		figures: [
			{
				figure: '38%',
				label: 'fewer wrong words when I talk over the device, from steering the microphones'
			},
			{ figure: '0', label: 'cloud services: speech in, model, speech out, all at home' },
			{ figure: '8', label: 'microphones on the first version’s array' }
		],
		built: [
			'The 2023 version: an eight-microphone array on a Raspberry Pi with WebRTC beamforming and voice detection, Whisper for speech to text on a GPU, Mixtral 8x7B for the replies, and neural text to speech. Fully local.',
			'Retrieval with LlamaIndex and Qdrant, including fetching papers from arXiv to answer research questions.',
			'Satellite, the room device: firmware and middleware for the Satellite1 board, a test of whether beam steering helps (18 takes of the same ten sentences), and a design for cancelling a TV it has no copy of.',
			'Merged pull requests upstream to the Satellite1 ESPHome firmware, its XMOS audio pipeline and its documentation.',
			'I taught myself Python building the first version.'
		],
		learned: [
			'Deleting the reply path deleted the three hardest problems.',
			'Steering the microphones only pays when you interrupt the device mid-sentence: 38% fewer wrong words in that case, nothing in a quiet room.',
			'Measure the GPU before planning around it. The model with “3B” in its name needed about 13 GB.'
		],
		stack: ['Raspberry Pi', 'XMOS', 'Whisper', 'pyannote', 'Postgres + pgvector', 'Python'],
		home: true,
		links: [
			{ label: 'The 2023 ALICE on GitHub', href: 'https://github.com/qnlbnsl/A.L.I.C.E' },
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
		tagline: 'The rack at home that everything else runs on.',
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
		tagline: 'Turning a 4D ultrasound scan into a picture of what the baby might look like.',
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
	},
	{
		id: 'open-source',
		name: 'Upstream fixes',
		group: 'personal',
		tagline: 'Fixes I’ve sent back to open-source projects I depend on.',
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
	}
];

/** @type {{id: ProjectGroup, title: string, intro: string}[]} */
export const projectGroups = [
	{
		id: 'work',
		title: 'Work',
		intro: 'The day job, since December 2018.'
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
