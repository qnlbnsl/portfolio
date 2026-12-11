/**
 * The résumé. The Experience page shows what I can do, by area of work, with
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
	'For eight years I’ve been the engineering org of a medical VR startup: building the product, running the infrastructure, passing the audits, co-writing the grant proposals, coming up with the patents, often all at once. I took the company from no cloud presence to SOC 2 certified, HIPAA compliant production on Google Cloud.';

/** The numbers, before the detail. */
export const highlights = [
	{ figure: '$2.5M+', label: 'in NIH funding, on proposals I co-wrote' },
	{ figure: '$30M+', label: 'raised across funding rounds, backed by my technical work' },
	{ figure: '98×', label: 'faster 4K VR video, from a patent built on my idea' },
	{ figure: '0', label: 'incidents across SOC 2 Type II audits, 2022 and 2024' },
	{ figure: '99.9%', label: 'uptime through a solo AWS to Google Cloud migration' },
	{ figure: '11 → 1', label: 'engineers, with AI agents and LGTM Studio doing the rest' }
];

/** @type {Area[]} */
export const areas = [
	{
		id: 'product',
		name: 'Product and engineering',
		summary:
			'The training platform end to end: live operating-room streaming, the services behind it, the apps on top, and the cart that brings it into the room.',
		work: [
			'Led full-stack development of an AR/VR/XR healthcare training platform (TypeScript, Python, Go, C++) across three product modes: live OR streaming (VR and 2D, 100+ concurrent viewers with conferencing and annotation), presenter mode (pre-recorded video via MPEG-DASH and a CDN, with live conferencing), and recording-only capture.',
			'Built and managed production infrastructure for a WebRTC SFU (MediaSoup): Packer-based VM images, Google Cloud deployment automation, TURN server provisioning, and CI/CD supporting a multi-worker architecture with 100+ concurrent viewers per stream.',
			'Developed a GPU-accelerated C++ cloud recorder using WebRTC M94 and NVIDIA NVENC hardware encoding (HEVC) on Tesla T4 GPUs, and a Go microservice for on-demand GCE VM lifecycle management.',
			'Architected an enterprise Go API server (170+ endpoints, OpenAPI 3.1): clean architecture with Google Wire DI, PostgreSQL, Firebase and Redis, distributed rate limiting via Redis sliding-window counters, and 100+ BDD scenarios in Cucumber/Godog.',
			'Executed a zero-downtime Firebase-to-PostgreSQL migration: 143 SQL migrations and 24 Go data transformations, behind an abstraction layer that ran Firestore, PostgreSQL and in-memory backends in parallel during the cutover.',
			'Built a serverless video transcoding pipeline on Cloud Run: FFmpeg MPEG-DASH encoding with a multi-bitrate ladder, DASH and MP4 output, and concurrent GCS uploads via Transfer Manager.',
			'Created an automated cloud scheduler (Node.js, Cloud Functions) for zero-touch event provisioning with a 15-minute lookahead, parallel media server and recorder deployment, and health validation.',
			'Implemented Ed25519 CDN URL signing in Go for time-limited, tamper-proof access to healthcare video.',
			'Architected the NoSQL data layer on Firebase connecting VR headsets, web and mobile; deployed coTURN for WebRTC NAT traversal with automated Let’s Encrypt certificates.',
			'Managed a Turborepo frontend monorepo (5 applications, 12 shared packages) spanning Next.js web apps, React Native mobile and a SvelteKit marketing site with 125+ components, on a shared design system with OpenAPI-generated TypeScript clients.',
			'Integrated DataDog APM, Sentry and OpenTelemetry across all backend services; built a HubSpot CRM integration with SHA-256 webhook verification for two-way instructor data sync.',
			'Designed and deployed the Medoptic V1 cart across all contracted locations; led product R&D in live operating rooms; managed a multinational team that delivered the mobile app to the stores.'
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
			'Every piece of cloud infrastructure, as the only infrastructure engineer: written as code, deployed by pipelines, and kept cheap.',
		work: [
			'Executed a complete six-phase AWS to Google Cloud migration solo in six months: resolved a $50K outstanding AWS balance, made responses 40% faster, held 99.9% uptime throughout, and cut architecture complexity by 60%.',
			'Managed 56+ Terraform workspaces governing 1,200+ resources across AWS and Google Cloud (Cloud Run, Cloud SQL, IAM, VPC, Lambda, S3, Route 53); cut provisioning time by 85% with policy as code in OPA, and spend by 30% with automated cost monitoring.',
			'Built 13 reusable GitHub Actions workflows shared across the organization: Go, TypeScript, Terraform and Packer pipelines with Workload Identity Federation (OIDC), CodeQL scanning, and cross-repository orchestration via GitHub Apps.',
			'Governed 50+ repositories through Terraform with JSON Schema validation, declarative team structures and role-based access across two GitHub organizations; automated the IAM lifecycle for 14+ service users with environment-scoped least privilege.',
			'Owned all cloud infrastructure as the sole infrastructure engineer; designed standby and scaling strategies that removed idle costs without touching the SLA.',
			'Built an immutable infrastructure pipeline with Packer for dev, staging and production VM images across media servers, TURN servers and GPU recorders.',
			'Led penetration-test remediation (OWASP A5/A6), removed orphaned cloud resources to cut spend, and evaluated an Azure migration projecting about 20% savings.'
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
			'The audits, end to end, and the identity and device controls that let the company pass them.',
		work: [
			'Owned SOC 2, HIPAA and security reporting end to end; completed SOC 2 Type II audits with HIPAA certification in 2022 and 2024, with zero incidents across all cycles.',
			'Architected the full enterprise identity stack: RADIUS, Azure AD, LDAPS and SSO across Jira, Notion, GitLab, GitHub, Bitbucket, LucidChart and Office 365.',
			'Configured Mosyle and Intune device policies for Mac and Windows that made the SOC 2 Type II and HIPAA certifications possible.'
		],
		tools: ['SOC 2 Type II', 'HIPAA', 'Azure AD', 'LDAPS', 'RADIUS', 'SSO', 'Intune', 'Mosyle']
	},
	{
		id: 'research',
		name: 'R&D and business',
		summary:
			'The research program with the CTO, and the grants, patents and proposals that fund it.',
		work: [
			'Directed R&D for AR/VR/XR healthcare training; co-invented the patents and co-wrote the grant proposals that secured $2.5M+ in NIH funding; my technical deliverables supported $30M+ raised across funding rounds.',
			'Co-inventor on three granted patents: the ideas were mine, and a colleague worked out the mathematics. One of them, US Patent 11,734,789, made 4K VR video transmission and rendering 98 times faster.',
			'Closed out an NIH Phase II SBIR ($1.8M), including the final RPPR and Federal Financial Report; now helping write U.S. government contract proposals and NIH R&D grants.',
			'On the 2023 NIH Phase II resubmission, on VR training in rural healthcare: rewrote the specific aims from the reviewers’ feedback, built the budget and its justification with the COO, and drafted the 12-page commercialization plan, the timeline, the recruitment and data safety plans, and the research-strategy sections on how the VR streaming works.',
			'In the funded study a partner university ran the research and I built the metrics dashboard. It showed that VR training through Immertec was non-inferior to in-person training for medical residents learning to manage postpartum hemorrhage and shoulder dystocia.',
			'Designed AI-assisted engineering workflows across development, testing and deployment. The engineering team peaked at eleven (five QA, three frontend, three backend); today it’s me and AI agents, with LGTM Studio covering QA, and no loss in platform output.'
		],
		tools: ['Grant writing (NIH SBIR)', 'Patents (co-inventor)', 'Government proposals', 'AR/VR/XR']
	}
];

/** Work outside Immertec. */
export const contract = {
	title: 'AI Engineer (Contract)',
	company: 'AmericanMG',
	where: 'Remote',
	period: '2024 – 2025',
	work: [
		'Built a multi-tenant agentic RAG platform on LangGraph, deployed to Cloud Run, with dynamic model selection (OpenAI, Anthropic, Gemini), Redis checkpointing and SSE streaming; guardrails keep competitors’ data from mixing during retrieval.',
		'Architected a HIPAA-compliant, local-first AI chat system for 50+ concurrent medical consultations: an AmazonMQ broker distributing queries to multi-threaded GPU inference workers, Fernet encryption, and seven-year audit retention.',
		'Built local LLM infrastructure under a zero-cloud constraint: SQS FIFO queues with a round-robin worker pool, SNS orchestration, and OpenAI-compatible local GPU servers that made moving from cloud to local seamless.',
		'Developed ICD-10 semantic code mapping: vector search across 70K+ diagnosis codes in MongoDB Atlas (3,584-dimension embeddings, cosine similarity), so symptoms in plain language find their codes.',
		'Created a production medical chatbot (Mainstay) with LangGraph agent orchestration, long-term conversation memory through vector search, and physician video recommendations based on the symptoms mentioned.',
		'Designed a multi-model inference pipeline with separate models for chat, summarization and medical verification, using Jinja2 prompt templates, a Flask-RESTX API on gevent, and MongoDB vectors alongside Supabase transactions.'
	],
	tools: ['LangGraph', 'RAG', 'Cloud Run', 'AmazonMQ', 'SQS', 'MongoDB Atlas', 'Supabase', 'Flask']
};

export const patents = {
	granted: [
		{
			title: 'Selective Transmission of Media Content',
			number: 'US 10,986,337',
			href: 'https://patents.google.com/patent/US10986337'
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
			'Financial modeling, grant writing (NIH SBIR), U.S. government proposals, patents (co-inventor), fundraising support'
	},
	{ name: 'Spoken', items: 'English and Hindi' }
];
