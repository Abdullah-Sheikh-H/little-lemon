import { initializeTimes, updateTimes } from "../reducers.js"

jest.mock("../api", () => ({
	fetchAPI: jest.fn(() => ["17:00", "18:00", "19:00"]),
}))

import { fetchAPI } from "../api"

describe("initializeTimes", () => {
	beforeEach(() => {
		fetchAPI.mockClear()
	})

	it("returns the array of times provided by fetchAPI", () => {
		const result = initializeTimes()
		console.log({ result })
		expect(result).toEqual(["17:00", "18:00", "19:00"])
		expect(fetchAPI).toHaveBeenCalledTimes(1)
	})
})

describe("updateTimes", () => {
	beforeEach(() => {
		fetchAPI.mockClear()
	})

	it("returns the times for the selected date from fetchAPI", () => {
		const state = ["17:00"]
		const action = { type: "update_times", date: "2026-08-01" }
		const result = updateTimes(state, action)

		expect(result).toEqual(["17:00", "18:00", "19:00"])
		expect(fetchAPI).toHaveBeenCalledTimes(1)
	})

	it("returns the unchanged state for an unknown action type", () => {
		const state = ["17:00"]
		const result = updateTimes(state, { type: "unknown" })
		expect(result).toBe(state)
	})
})
