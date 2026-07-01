/**
 * Little Lemon booking API.
 *
 * In the official Coursera capstone, this script is provided for you and
 * loaded globally via a <script> tag in index.html, exposing window.fetchAPI
 * and window.submitAPI. This file reproduces the same contract as an ES
 * module so the app can be developed and unit-tested without that external
 * script. If you are submitting this for the Coursera peer-review and have
 * been given the official api.js, drop it into /public and swap the imports
 * below for the window.fetchAPI / window.submitAPI globals instead.
 */

// Deterministic pseudo-random generator seeded by date so the same date
// always returns the same available times (mirrors the official mock API).
function seededRandom(seed) {
	let value = seed
	return () => {
		value = (value * 9301 + 49297) % 233280
		return value / 233280
	}
}

const ALL_TIMES = [
	"17:00",
	"17:30",
	"18:00",
	"18:30",
	"19:00",
	"19:30",
	"20:00",
	"20:30",
	"21:00",
	"21:30",
	"22:00",
]

/**
 * Returns an array of available reservation times for the given date.
 * @param {Date} date
 * @returns {string[]}
 */
export function fetchAPI(date) {
	console.log("hi")
	const seed = date instanceof Date ? date.getDate() + date.getMonth() * 31 : 1
	const random = seededRandom(seed || 1)
	return ALL_TIMES.filter(() => random() > 0.3)
}

/**
 * Submits a booking. Always succeeds in this mock implementation, mirroring
 * the official API's behavior for valid form data.
 * @param {object} formData
 * @returns {boolean}
 */
export function submitAPI(formData) {
	return Boolean(formData)
}
