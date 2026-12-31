/**
 * The résumé. The Experience page shows what I’ve built, by area of work, with
 * the roles I held as a timeline above it. Home reads the roles too.
 *
 * Detail level: everything on the owner's own résumé may be published
 * (the owner, 2026-12-09: "everything on the résumé"). What stays private is
 * code, and the company's own secret mechanics.
 *
 * @typedef {object} Role
 * @property {string} id
 * @property {string} title
 * @property {string} [qualifier] - Shown beside the period.
 * @property {string} period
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
 * @property {string} summary
 * @property {string[]} work - Résumé bullets, most telling first.
 * @property {string[]} tools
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
				link: null
			},
			{
				id: 'program-manager',
				title: 'Program Manager, R&D',
				qualifier: 'Part-time since Oct 2025',
				period: 'Jan 2023 - Present',
				link: '/blog/patent'
			},
			{
				id: 'compliance',
				title: 'Compliance and Security Officer',
				period: 'Jan 2022 - Present',
				link: null
			},
			{
				id: 'devops',
				title: 'DevOps & Infrastructure Engineer',
				period: 'Jan 2021 - Oct 2025',
				link: null
			},
			{
				id: 'software-dev',
				title: 'Full-Stack Software Developer',
				period: 'Aug 2020 - Oct 2025',
				link: null
			},
			{
				id: 'product-manager',
				title: 'Product Manager, Medoptic',
				period: 'Jan 2020 - Aug 2020',
				link: null
			},
			{
				id: 'network-security',
				title: 'Network Security Engineer',
				qualifier: 'Intern from Dec 2018',
				period: 'Jul 2019 - Jan 2022',
				link: null
			}
		]
	}
];

export const summary =
	'I’ve worked on both ends of a live surgery broadcast, from troubleshooting cameras in the operating room to running the cloud infrastructure. I also build tools to coordinate AI agents that write, test and review software in parallel.';

export const sideProjects = [
	{
		name: 'LGTM Studio',
		title: 'AI agent orchestration',
		href: '/projects/lgtm-studio',
		story:
			'I’m building a workspace for coding agents. I paired each agent building the engine with testers and reviewers from another AI provider. In one round, I split 133 review items among 80 Codex agents. They resolved 130 in one pull request.',
		evidence:
			'After 5,762 tests passed, I tried the chat. One reply appeared in three boxes. I had the agents add a live browser check before merging. An independent agent found the check could still pass with stray fragments, so we tightened it to require exactly one complete reply.',
		post: '/blog/tests-green-reply-in-pieces'
	},
	{
		name: 'Alice',
		title: 'Speech recognition on a Raspberry Pi and Jetson',
		href: '/projects/alice',
		story:
			'I wanted to interrupt my voice assistant while it was talking. I modified the control software to capture four synchronized microphones and tested five processing methods on 18 recordings.',
		evidence:
			'With the speaker on, delay-and-sum beamforming cut word errors from 40.5 to 24.7 per 100 words compared with the audio chip. One quiet-room take still failed my regression test, going from one error to three.',
		post: '/blog/four-microphones-one-voice'
	}
];

/** The numbers, before the detail. */
export const highlights = [
	{ figure: '$2.5M+', label: 'in NIH funding on proposals I co-wrote' },
	{ figure: '$30M+', label: 'raised by Immertec across funding rounds' },
	{ figure: '98×', label: 'faster 4K VR video with technology we patented' },
	{ figure: '0', label: 'incidents across SOC 2 Type II audits, 2022 and 2024' },
	{ figure: '99.9%', label: 'uptime during our move from AWS to Google Cloud' },
	{ figure: '100+', label: 'viewers on a single live surgery stream' }
];

// Keep individual contributions and team outcomes consistent across the site and both PDFs.
export const medopticCart =
	'I co-designed the Medoptic V1 cart. Our field operations team deployed it at every contracted location.';

export const localRecorder =
	'I built a local C++ recorder that combines multiple camera feeds in real time with CUDA and encodes H.265 video on the workstation’s NVIDIA GPU.';

export const videoPipelines =
	'I’m building two pipelines, one for on-site recording and one for browser-based editing. Staff will be able to sync the feeds and redact sensitive details before rendering the full-resolution video.';

export const cloudMigration =
	'I took over the move from AWS to Google Cloud after another engineer built the base Terraform module and deployed part of the infrastructure. I simplified the configuration, wrote the missing Terraform code and finished the rollout.';

export const platformMigration =
	'Our engineering team built a Go API with more than 170 endpoints and moved the platform from Firebase to PostgreSQL without downtime.';

export const recording = {
	title: 'Recording and editing surgical video',
	work: [localRecorder, videoPipelines]
};

/** @type {Area[]} */
export const areas = [
	{
		id: 'product',
		name: 'Product and engineering',
		summary:
			'I worked on the hardware in the operating room and wrote software alongside the rest of the engineering team. Here’s how the pieces fit together.',
		work: [
			medopticCart,
			'In the operating room, I tested camera setups and helped troubleshoot live streams. Our team built three ways to teach a procedure. Physicians can watch live in VR or on a screen, discuss a recording with a presenter, or record a case for later.',
			'Our WebRTC infrastructure supports more than 100 concurrent viewers per stream. The team used MediaSoup, TURN servers and Google Cloud to connect viewers to the operating room.',
			'Fifteen minutes before a case, our scheduler starts the media servers and recorder in parallel and checks that they’re ready. The cloud recorder uses NVIDIA hardware to encode the video.',
			'For replay, our Cloud Run pipeline uses FFmpeg to prepare multiple bitrates and publish MPEG-DASH and MP4 versions to Cloud Storage.',
			platformMigration,
			'The team ran the old and new databases side by side through 143 SQL migrations and 24 Go data transformations. The API uses Redis for rate limiting and has more than 100 behavior-driven test scenarios.',
			'Our web and mobile teams shared a TypeScript design system and API clients across five applications and twelve packages, including Next.js, React Native and SvelteKit.',
			'Our backend services use Datadog, Sentry and OpenTelemetry. A HubSpot integration keeps instructor records in sync in both directions.'
		],
		tools: [
			'TypeScript',
			'Go',
			'C++',
			'Python',
			'WebRTC',
			'MediaSoup',
			'PostgreSQL',
			'Firebase',
			'Redis',
			'FFmpeg',
			'Next.js',
			'React Native',
			'SvelteKit'
		]
	},
	{
		id: 'infrastructure',
		name: 'Infrastructure and DevOps',
		summary:
			'I set up Immertec’s first cloud environment. Other engineers expanded it as the company grew.',
		work: [
			cloudMigration,
			'Over the six-month move, uptime held at 99.9% and response times improved by 40%.',
			'We managed more than 1,200 resources across both clouds in 56+ Terraform workspaces. Policy checks cut provisioning time by 85%, and automated cost monitoring helped reduce spending by 30%.',
			'Our teams shared 13 GitHub Actions workflows for Go, TypeScript, Terraform and Packer. The workflows used short-lived credentials and included automated code checks.',
			'We used Terraform to manage access to more than 50 repositories across two GitHub organizations. Service accounts received permissions specific to each environment.',
			'Our deployment pipeline used Packer to produce consistent machine images for media servers, TURN servers and GPU recorders in development, staging and production.'
		],
		tools: [
			'Terraform',
			'OPA',
			'Google Cloud',
			'AWS',
			'Cloud Run',
			'GitHub Actions',
			'Packer',
			'Docker',
			'Kubernetes'
		]
	},
	{
		id: 'security',
		name: 'Security and compliance',
		summary:
			'I handled the engineering side of our SOC 2 Type II audits, including access controls and device policies.',
		work: [
			'Immertec completed SOC 2 Type II audits in 2022 and 2024 with zero incidents. Our compliance work also covered HIPAA requirements.',
			'We used RADIUS, Azure AD and LDAPS to manage access and single sign-on across engineering and business tools.',
			'Our team used Mosyle and Intune to enforce device policies on Macs and Windows computers.'
		],
		tools: ['SOC 2 Type II', 'HIPAA', 'Azure AD', 'LDAPS', 'RADIUS', 'SSO', 'Intune', 'Mosyle']
	},
	{
		id: 'research',
		name: 'R&D and business',
		summary:
			'The research program with the CTO, and the grants, patents and proposals that fund it.',
		work: [
			'I co-wrote proposals that secured more than $2.5 million in NIH funding for medical training research. Our technical work also supported Immertec’s fundraising across multiple rounds.',
			'I’m a co-inventor on three granted patents. Our work on image distortion correction made transmission and rendering of 4K VR video 98 times faster.',
			'For a rural healthcare proposal in 2023, we revised the research aims in response to reviewers’ feedback. I worked with our chief operating officer on the budget and helped explain the streaming technology and commercialization plan.',
			'Our research covered AR/VR/XR training for physicians. We also prepared the final research and financial reports for a Phase II NIH grant.',
			'Our university partner studied how medical residents learned to manage postpartum hemorrhage and shoulder dystocia. The study found VR training non-inferior to in-person instruction. Our team tracked the results in a dashboard.'
		],
		tools: ['Grant writing (NIH SBIR)', 'Patents', 'Government proposals', 'AR/VR/XR']
	}
];

export const patents = {
	granted: [
		{
			title: 'Selective Transmission of Media Content',
			number: 'US 10,986,337',
			// The USPTO correction on the last page adds Kunal to the inventor list.
			href: 'https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10986337#page=19'
		},
		{
			title: 'Image Capture Calibration',
			number: 'US 12,067,692',
			href: 'https://patents.google.com/patent/US12067692'
		},
		{
			title: 'Image Distortion Correction',
			number: 'US 11,734,789',
			href: 'https://patents.google.com/patent/US11734789'
		}
	],
	provisional: [
		{ title: 'Cloud-Based Foveated Live Streaming', number: '63/560,481' },
		{ title: 'Cloud-Based VR Video Conferencing', number: '63/426,109' },
		{ title: 'Mobile Cart with 3D Streaming', number: '63/410,085' }
	]
};

export const publication = {
	href: 'https://doi.org/10.1177/1071181321651332',
	finding:
		'In our published test of stereoscopic VR streaming, one-way audio and video latency was under half a second.',
	citation:
		'Celebi, K., Bailey, S., Burns, M., & Bansal, K. (2021). Is Virtual Reality Streaming Ready for Remote Medical Education? Measuring Latency of Stereoscopic VR for Telementoring.',
	venue: 'Proceedings of the HFES Annual Meeting, 65, 757–761'
};

export const education = {
	degree: 'B.S. Cybersecurity and Management Information Systems (double major)',
	school: 'The University of Tampa',
	year: '2018'
};

/** Everything I work with, as on the résumé. */
export const skills = [
	{
		name: 'AI agent orchestration',
		items:
			'Parallel task planning, Agent Client Protocol, Codex, Claude, independent test generation and code review, browser testing with live agents'
	},
	{ name: 'Languages', items: 'Python, TypeScript, JavaScript, Go, C++, Bash, SQL' },
	{
		name: 'AI and ML',
		items:
			'LLM integration (OpenAI, Anthropic), local inference (llama.cpp, MLX), fine-tuning (LoRA, PyTorch, Hugging Face), image generation (Stable Diffusion, FLUX.1, ComfyUI), speech to text (Whisper), RAG (LlamaIndex, LangGraph), vector search (Qdrant, MongoDB Atlas)'
	},
	{
		name: 'Cloud and DevOps',
		items:
			'Terraform and OPA, Google Cloud (Cloud Run, GKE, IAM, VPC, Workload Identity), AWS (Lambda, EC2, S3, IAM, Route 53), Docker, Kubernetes, GitHub Actions, Packer'
	},
	{ name: 'Observability', items: 'DataDog APM, Sentry, OpenTelemetry, CodeQL' },
	{
		name: 'Networking and media',
		items: 'Zero trust, WebRTC, MPEG-DASH, CDN delivery, Nginx, Proxmox, 10 GbE, UniFi'
	},
	{
		name: 'Identity and compliance',
		items: 'SOC 2 Type II, HIPAA, HITRUST, Azure AD, LDAPS, RADIUS, SSO, Intune, Mosyle'
	},
	{
		name: 'Platforms',
		items:
			'Firebase, React Native and Expo, SvelteKit, Turborepo, Qt and DirectX, Home Assistant, ESPHome, n8n, HubSpot'
	},
	{
		name: 'Business',
		items:
			'Financial modeling, grant writing (NIH SBIR), U.S. government proposals, patents, fundraising support'
	},
	{ name: 'Spoken', items: 'English and Hindi' }
];
