/**
 * The game's sounds, made on the spot by the browser's audio engine. There
 * are no audio files. Nothing plays until the player has clicked, which is
 * also the first moment a browser allows sound.
 */

/** @typedef {[type: OscillatorType | 'noise', from: number, to: number, length: number, volume: number, delay?: number]} Blip */

/** @type {Record<string, Blip[]>} */
const SOUNDS = {
	print: [
		['square', 900, 240, 0.07, 0.5],
		['noise', 3200, 800, 0.05, 0.35]
	],
	debugger: [
		['noise', 1800, 200, 0.22, 0.9],
		['sawtooth', 220, 60, 0.18, 0.5]
	],
	rollback: [
		['sawtooth', 110, 880, 0.5, 0.6],
		['noise', 400, 4000, 0.5, 0.4],
		['sine', 880, 1760, 0.3, 0.4, 0.45]
	],
	hit: [['square', 300, 180, 0.04, 0.25]],
	kill: [
		['noise', 1200, 150, 0.16, 0.6],
		['square', 260, 70, 0.16, 0.4]
	],
	bossDown: [
		['sawtooth', 300, 40, 0.9, 0.7],
		['noise', 2000, 100, 0.9, 0.6]
	],
	boss: [
		['sawtooth', 70, 110, 0.6, 0.7],
		['sawtooth', 73, 116, 0.6, 0.5]
	],
	hurt: [
		['sawtooth', 200, 90, 0.18, 0.6],
		['noise', 900, 300, 0.1, 0.4]
	],
	throw: [['triangle', 500, 300, 0.08, 0.2]],
	pickup: [
		['square', 660, 660, 0.06, 0.3],
		['square', 990, 990, 0.09, 0.3, 0.06]
	],
	key: [
		['square', 660, 660, 0.07, 0.3],
		['square', 880, 880, 0.07, 0.3, 0.07],
		['square', 1320, 1320, 0.12, 0.3, 0.14]
	],
	door: [['sawtooth', 70, 130, 0.3, 0.3]],
	locked: [
		['square', 140, 140, 0.08, 0.35],
		['square', 110, 110, 0.12, 0.35, 0.1]
	],
	secret: [
		['triangle', 523, 523, 0.1, 0.4],
		['triangle', 659, 659, 0.1, 0.4, 0.1],
		['triangle', 784, 784, 0.1, 0.4, 0.2],
		['triangle', 1047, 1047, 0.25, 0.4, 0.3]
	],
	dead: [
		['sawtooth', 220, 40, 1.1, 0.6],
		['square', 110, 30, 1.1, 0.4]
	],
	clear: [
		['square', 523, 523, 0.12, 0.35],
		['square', 659, 659, 0.12, 0.35, 0.13],
		['square', 784, 784, 0.12, 0.35, 0.26],
		['square', 1047, 1047, 0.4, 0.35, 0.39]
	]
};

export function createSound() {
	/** @type {AudioContext | null} */
	let audio = null;
	/** @type {GainNode | null} */
	let master = null;
	/** @type {AudioBuffer | null} */
	let hiss = null;
	let muted = false;

	/** Call from a click or a key press: browsers only start sound from one. */
	function unlock() {
		try {
			if (!audio) {
				const Engine = window.AudioContext ?? /** @type {any} */ (window).webkitAudioContext;
				if (!Engine) return;
				const made = new Engine();
				audio = made;
				master = made.createGain();
				master.gain.value = 0.3;
				master.connect(made.destination);
				hiss = made.createBuffer(1, made.sampleRate, made.sampleRate);
				const data = hiss.getChannelData(0);
				for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
			}
			// A missing output device can reject asynchronously. Retry on the next gesture.
			if (audio.state === 'suspended') void audio.resume().catch(() => {});
		} catch {
			// No sound on this device. The game plays the same without it.
			audio = null;
		}
	}

	/** @param {string} name */
	function play(name) {
		if (muted || !audio || !master || !SOUNDS[name]) return;
		for (const [type, from, to, length, volume, delay = 0] of SOUNDS[name]) {
			const at = audio.currentTime + delay;
			const gain = audio.createGain();
			gain.gain.setValueAtTime(volume, at);
			gain.gain.exponentialRampToValueAtTime(0.001, at + length);
			gain.connect(master);
			if (type === 'noise') {
				const source = audio.createBufferSource();
				source.buffer = hiss;
				const filter = audio.createBiquadFilter();
				filter.type = 'lowpass';
				filter.frequency.setValueAtTime(from, at);
				filter.frequency.exponentialRampToValueAtTime(Math.max(40, to), at + length);
				source.connect(filter).connect(gain);
				source.start(at, Math.random() * 0.5, length);
			} else {
				const source = audio.createOscillator();
				source.type = type;
				source.frequency.setValueAtTime(from, at);
				source.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + length);
				source.connect(gain);
				source.start(at);
				source.stop(at + length);
			}
		}
	}

	return {
		unlock,
		play,
		/** @param {boolean} value */
		mute(value) {
			muted = value;
		},
		close() {
			void audio?.close();
			audio = null;
		}
	};
}
