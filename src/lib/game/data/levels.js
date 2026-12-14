/**
 * The three maps. One character is one cell.
 *
 * Walls are whatever `walls` names (and `E`, the lift). Everything else is
 * floor with something standing on it:
 *
 *   .  floor              P  where you start        X  the way out
 *   D  door               R  red-card door          B  blue-card door
 *   S  secret door        Z  gate that opens when the boss in front of it dies
 *   b  bug                d  pitch deck             a  AWS bill      u  audit
 *   1  The Grant          2  "Let's move infra to GCP"               3  Prod Is Down
 *   c  coffee             p  pizza                  m  breakpoints   g  the Debugger
 *   r  red key card       k  blue key card          *  where the Rollback appears
 *   o  couch   t  desk    f  plant   l  lamp        s  sodas         x  boxes
 *
 * `zones` repaint part of a map. `tour` is the walk the preview on Home takes.
 *
 * @typedef {object} Zone
 * @property {number[]} box - left, top, right, bottom, in cells, inclusive.
 * @property {Record<string, string>} [walls]
 * @property {string} [floor]
 * @property {string} [ceil]
 *
 * @typedef {object} LevelDef
 * @property {string} name
 * @property {string} place
 * @property {string} brief - One line shown as the level starts.
 * @property {string[]} map
 * @property {Record<string, string>} walls
 * @property {string} floor
 * @property {string} ceil
 * @property {number} facing - Radians; 0 looks east, down the row.
 * @property {Zone[]} [zones]
 * @property {number[][]} [tour]
 */

/** @type {LevelDef[]} */
export const LEVELS = [
	{
		name: 'The Startup',
		place: 'Couches, soda, T-shirts. You wore the suit.',
		brief: 'Find the red key card. The lift is behind the red door.',
		walls: { '#': 'drywall', '%': 'brick', W: 'whiteboard', G: 'window' },
		floor: 'carpet',
		ceil: 'ceilOffice',
		facing: 0,
		tour: [
			[2.5, 2.5],
			[4.4, 3.5],
			[7.5, 3.5],
			[10.5, 1.6],
			[13.5, 3.5],
			[10.5, 5.4],
			[7.5, 3.5],
			[4.4, 3.5]
		],
		map: [
			'######GG####GG######WWWW####',
			'#....#.........%...........#',
			'#.P..#..o...o..%...d...d...#',
			'#....D.........D.....r.....#',
			'#.f..#..o.s.o..%.....d.....#',
			'#....#.......b.%...........#',
			'##D######D######%%%%%%D%%%%#',
			'#......#.......#...........#',
			'#.t.t..#..c.c..#..t..t..t..#',
			'#......D...g...D.....b.....#',
			'#.t.t.b#...p...#..t..t..t..#',
			'#......#.......#..........m#',
			'#.t.t..###S#####.b.......b.#',
			'#b.....#m...m####R##########',
			'#....b.#..p..#l.....#......#',
			'#......#.....#......D..XX..E',
			'#.f....#######l..b..#......#',
			'############################'
		]
	},
	{
		name: 'Audit Season',
		place: 'The records room. Somebody has to read all of it.',
		brief: 'Blue card, then red card, then whatever is behind the red door.',
		walls: { '#': 'woodpanel', F: 'filing' },
		floor: 'tile',
		ceil: 'ceilOffice',
		facing: 0,
		map: [
			'##############################',
			'#.....#FFFFFFFFF#............#',
			'#.P...#.........#..u......u..#',
			'#.....D..F.F.F..D............#',
			'#..x.g#.bF.F.Fb.#.....x......#',
			'#######..F.F.F..#...k........#',
			'#cpm..S.........#..u.........#',
			'#######FFFFBFFFF##############',
			'#.....#....b....#m..........c#',
			'#.m...#.x.....x.#..F......F..#',
			'#.....D.........R.....1......#',
			'#.p...#.x..u..x.#............#',
			'#.....#.........#..F......F..#',
			'#######....r....#p..........m#',
			'#xx...S.........#######Z######',
			'#m.c..###########............#',
			'#################....XX......#',
			'#####################EE#######'
		]
	},
	{
		name: 'Production',
		place: 'One cloud, then the other. It is 4:55 on a Friday.',
		brief: 'Somebody said: let’s move infra to GCP.',
		walls: { '#': 'panelA', V: 'rackA' },
		floor: 'grateA',
		ceil: 'ceilDark',
		facing: -Math.PI / 2,
		zones: [
			{
				box: [25, 0, 33, 21],
				walls: { '#': 'panelB', V: 'rackB' },
				floor: 'floorB',
				ceil: 'ceilB'
			},
			{ box: [14, 10, 24, 20], walls: { '#': 'prodwall', V: 'rackA' }, floor: 'floorProd' }
		],
		map: [
			'##################################',
			'#.............#..........#...c...#',
			'#.VVVV.VVVV.a.#..........#.VV.VV.#',
			'#.....b.......#..........#.......#',
			'#.VVVV.VVVV...#..V....V..#.VV.VV.#',
			'#.........c...D....2.....Z...a...#',
			'#.VVVV.VVVV...#..V....V..#.VV.VV.#',
			'#..a......b...#..........#.......#',
			'#.VVVV.VVVV.m.#..........#.VV.VV.#',
			'#.............#.p..c...m.#...b...#',
			'#.VVVV.VVVV...############.VV.VV.#',
			'#......b......#.c......m.#...p...#',
			'#.VVVV.VVVV...#....3.....#.VV.VV.#',
			'#.............#..V....V..#...a...#',
			'#.VVVV.VVVV.a.#..........#.VV.VV.#',
			'#.....p.......#..........B.......#',
			'#.VVVV.VVVV...#....*.....#.VV.VV.#',
			'#.............#..V....V..#..b....#',
			'#.VVVV.VVVV.c.#..........#.VV.VV.#',
			'#.P.g.........#.p......m.#..k..m.#',
			'#.............############.......#',
			'##################################'
		]
	}
];
