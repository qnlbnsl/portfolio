/**
 * The words the game says. Edit freely: one line is picked at random each
 * time. Every figure here is one the site already publishes elsewhere.
 */
export const lines = {
	/** Said when an enemy of that kind is squashed. */
	kill: {
		bug: [
			'Outage avoided.',
			'Works on my machine.',
			'Closed: cannot reproduce.',
			'Ticket closed.',
			'Tests are green.',
			'It was DNS.',
			'Pager stays quiet.',
			'Not a feature after all.',
			'That one was load-bearing.'
		],
		deck: ['No more pitch decks.'],
		bill: ['$50K, settled.'],
		audit: ['SOC 2 Type II. Zero incidents.'],
		grant: ['Funded. Co-wrote it.'],
		gcp: ['Moved. 99.9% uptime.'],
		prod: ['Rolled back. Back in ten minutes.']
	},
	/** Said, now and then, when you are hit. */
	hurt: ['I blame Kunal.', 'Production is down.', 'Who approved this?'],
	dead: 'The bugs shipped. I blame Kunal.',
	/** The Grant, between its two phases. */
	reviewers: 'Phase I, beaten. The reviewers have notes.',
	resubmission: 'It is back: the Resubmission.',
	/** The last fight. */
	stalled: 'Nobody in the room will say yes.',
	rollbackReady: 'The Rollback is on the floor. Take the shot.',
	/** The end screen. */
	ending: 'It’s better to ask for forgiveness than permission.',
	rootCause: 'Root cause: I blame Kunal.',
	/** Doors that will not open yet. */
	needRed: 'Locked. It wants the red key card.',
	needBlue: 'Locked. It wants the blue key card.',
	secret: 'A secret room.'
};

/** @param {string[]} list */
export const pick = (list) => list[Math.floor(Math.random() * list.length)];
