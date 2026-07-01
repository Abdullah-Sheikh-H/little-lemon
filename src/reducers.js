import { fetchAPI } from "./api.js"

/**
 * Initializer for the availableTimes reducer. Fetches today's available
 * reservation times from the booking API.
 */
export function initializeTimes() {
	return fetchAPI(new Date())
}

/**
 * Reducer for the availableTimes state. Re-fetches available times from the
 * API whenever a new date is selected.
 */
export function updateTimes(state, action) {
	switch (action.type) {
		case "update_times": {
			const selectedDate = action.date ? new Date(action.date) : new Date()
			return fetchAPI(selectedDate)
		}
		default:
			return state
	}
}
