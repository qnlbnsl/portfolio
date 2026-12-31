// Wrong words per hundred. One microphone includes echo cancellation.
const methods = ['Chip output', 'One microphone', 'Simple beam', 'Adaptive beam'];
/** @param {string} title @param {number[]} values */
const group = (title, values) => ({
	title,
	rows: methods.map((label, index) => ({ label, value: values[index] }))
});
export const results = [
	group('Device talking over me', [40.5, 32.7, 24.7, 28.5]),
	group('Quiet room', [3.8, 1.9, 2.7, 1.7]),
	group('All 18 takes', [16.7, 12.5, 10.0, 11.0])
];
