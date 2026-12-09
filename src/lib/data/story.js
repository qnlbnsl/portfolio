// The Story page: how I got here, told in chapters. Kept short on purpose:
// the owner approved this version on 2026-12-09 after cutting a longer one
// as oversharing. Add to it only with the owner's yes.
//
// A chapter's body is a list of paragraphs. An entry written as
// `{ pull: '…' }` is a line set large and highlighted.

/** @typedef {string | {pull: string}} Block */
/** @typedef {{id: string, title: string, place: string, when: string, body: Block[]}} Chapter */

export const opening = {
	title: 'How I got here.',
	lede: 'My job title won’t tell you. So, from the top.'
};

/** @type {Chapter[]} */
export const chapters = [
	{
		id: 'turtle',
		title: 'It started with a turtle',
		place: 'New Delhi',
		when: '2005 – 2012',
		body: [
			'Sixth grade. The school computer lab sat us in front of Logo: type a command, and a little “turtle” draws a line across the screen. The turtle was a triangle. That was the whole lesson. Move the triangle.',
			'I went home and begged my dad for a computer. He grew up with nothing, and it cost him months of savings. He bought it anyway.',
			'Then a tutor showed me a cheat code for solitaire that wins the game instantly.',
			{ pull: 'A program has rules, and the rules can be bent.' },
			'A few years later a security workshop at school phished my friend in front of the whole class, and I was hooked. Then I got blamed for something done on a lab computer that I didn’t do. The logs would have cleared me. Nobody would look at them.',
			'That’s what pushed me toward security, and it’s why I still won’t touch a bug until someone shows me the evidence.'
		]
	},
	{
		id: 'headset',
		title: 'The headset I couldn’t build',
		place: 'Pennsylvania, then Tampa',
		when: '2012 – 2018',
		body: [
			'I came to the US for college in 2012 and wasn’t a good student. What stuck was a course on risk and threats, built for counterintelligence work. I finished in Tampa, in cybersecurity and MIS.',
			'Years before, I’d wanted an Oculus Rift so badly that I tried to build one. I got the software working, then priced the lenses and displays and remembered I was a broke college kid.',
			'In my last semester I walked past some people outside the computer lab wearing VR headsets. That was all I needed. I talked VR at them until I heard the word “internship,” and left my résumé.',
			'They called. I showed up in a full suit and tie, thinking they were a big company. They were in T-shirts, on couches, drinking soda. I bombed the interview.',
			'Their CTO says he hired me because I didn’t lie. I told them about the headset I tried to build, and that I failed. He’s my best friend now.'
		]
	},
	{
		id: 'operating-room',
		title: 'Six in the morning, in an operating room',
		place: 'Texas',
		when: 'Dec 2018 – 2019',
		body: [
			'I graduated in December and started coming in before the internship officially began. A few weeks later they asked if I wanted to go to Texas. I went.',
			'My first day, a patient was getting a cochlear implant. I was standing in an operating room at 6 a.m., trying very hard to stay out of everyone’s way, while we streamed the surgery live. Twelve-hour days, on our feet.',
			'You learn things in that room. How a surgeon talks to their team when something goes wrong. How to fix a broken stream quietly while all of it happens around you. A lot about cameras.',
			{ pull: 'Surreal. That’s the only word I’ve got.' },
			'In July they hired me full time. Somebody was telling me my work was worth something.'
		]
	},
	{
		id: 'blame',
		title: '“I blame Kunal”',
		place: 'Immertec',
		when: '2019 – today',
		body: [
			'There’s a running joke at work: if anything goes wrong, it’s Kunal’s fault. It’s funny. It also means I was in the middle of everything.',
			'Once, a database query started taking everything down and it wasn’t coming back on its own. I read the logs, saw what was being hit, and said I was rolling back. Nobody in the room would say yes.',
			'I did it anyway. We were back in ten minutes. Then I handed it to better engineers to find out what really happened and fix it properly.',
			{ pull: 'It’s better to ask for forgiveness than permission.' }
		]
	},
	{
		id: 'still-here',
		title: 'Why I’m still here',
		place: 'Operating rooms',
		when: 'Eight years on',
		body: [
			'We were streaming for a heart specialist whose patient had a blocked artery. Her leg was already starting to go. He couldn’t get the wire through, and every try risked tearing the artery.',
			'His mentor was watching through our stream from somewhere else entirely. He told him a different way to guide the wire, and when the surgeon was ready to give up, he just kept saying: keep spinning. Keep spinning.',
			{ pull: 'The wire broke through. She kept her legs.' },
			'It was the first time anyone had used what we built to guide a surgeon in the middle of a procedure. Most surgeons can’t give up three or four days to watch someone else operate. We ask for two hours.',
			'That’s why I’m still here. I believe the thing we made helps people.'
		]
	}
];

export const beliefs = {
	title: 'What I believe',
	intro: 'Nobody hands you a meaning, so I’ve picked mine: do good for the people around me.',
	items: [
		{
			title: 'Duty comes first.',
			text: 'To my family, my friends, and the work. I come near the bottom of that list.'
		},
		{
			title: 'People change.',
			text: 'Good people do bad things in bad situations, and bad people can become good.'
		},
		{
			title: 'Loyalty is earned, and kept.',
			text: 'When someone backs me, I back them, and I don’t forget it.'
		},
		{
			title: 'Say yes early. Learn to say no later.',
			text: 'Somebody had to do it, so I got to do it. That’s how I learned most of what I know.'
		}
	]
};

export const closing = {
	title: 'What I’m for',
	body: [
		'I know how hard life can get, because it’s been hard on me. If something I build makes someone else’s life better, I’ve done my job.'
	],
	cta: 'If that sounds like someone you’d want to talk to… I’d like that.'
};
