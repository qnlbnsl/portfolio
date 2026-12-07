<script>
	/**
	 * The site's one icon set: 24-unit outlines with a 1.6 stroke. Icons are
	 * decoration here; the text beside each one carries the meaning.
	 */
	const paths = {
		'arrow-right': 'M5 12h14M13 6l6 6-6 6',
		'arrow-left': 'M19 12H5M11 6l-6 6 6 6',
		'arrow-down': 'M12 5v14M6 13l6 6 6-6',
		'arrow-up-right': 'M7 17 17 7M8 7h9v9',
		'chevron-right': 'm9 6 6 6-6 6',
		moon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z',
		sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4',
		printer: 'M6 9V3h12v6M6 17H4V9h16v8h-2M6 14h12v7H6z',
		search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',
		download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
		copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
		check: 'm5 12 5 5 9-10'
	};

	/** @type {{name: keyof typeof paths, size?: number}} */
	let { name, size = 18 } = $props();
</script>

<svg
	viewBox="0 0 24 24"
	width={size}
	height={size}
	fill="none"
	stroke="currentColor"
	stroke-width="1.6"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"><path d={paths[name]} /></svg
>
