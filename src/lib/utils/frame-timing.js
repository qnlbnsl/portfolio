// A teaching example, independent of the recorder. Use integer ticks until
// after frame selection so an exact boundary never rounds to the prior frame.
/** @param {number} tick 1-based output tick, from 1 to 30
 * @param {boolean} delayed Add 25 ms of travel time to the fastest input.
 */
export function sampleFrames(tick, delayed) {
	const sources = [24, 30, 60].map((rate) => {
		const delay = delayed && rate === 60 ? 25 : 0;
		const index = Math.floor(((tick * 1000 - delay * 30) * rate) / 30000);
		return { rate, index, captured: (index * 1000) / rate, delay };
	});
	return { time: (tick * 1000) / 30, sources };
}
