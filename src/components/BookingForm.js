import React, { useState } from "react"
import PropTypes from "prop-types"

const OCCASIONS = ["Birthday", "Anniversary", "Engagement"]

function todayISO() {
	const today = new Date()
	const offset = today.getTimezoneOffset()
	const local = new Date(today.getTime() - offset * 60 * 1000)
	return local.toISOString().split("T")[0]
}

export function validate(fields) {
	const errors = {}

	if (!fields.date) {
		errors.date = "Please choose a date."
	} else if (fields.date < todayISO()) {
		errors.date = "Date cannot be in the past."
	}

	if (!fields.time) {
		errors.time = "Please choose a time."
	}

	const guests = Number(fields.guests)
	if (!fields.guests) {
		errors.guests = "Please enter the number of guests."
	} else if (!Number.isInteger(guests) || guests < 1 || guests > 10) {
		errors.guests = "Number of guests must be a whole number between 1 and 10."
	}

	if (!fields.occasion) {
		errors.occasion = "Please select an occasion."
	}

	return errors
}

export default function BookingForm({ availableTimes, dispatch, submitForm }) {
	const [fields, setFields] = useState({
		date: todayISO(),
		time: "",
		guests: "2",
		occasion: "",
	})
	const [errors, setErrors] = useState({})
	const [submitAttempted, setSubmitAttempted] = useState(false)

	const handleChange = (event) => {
		const { name, value } = event.target
		const nextFields = { ...fields, [name]: value }
		setFields(nextFields)

		if (name === "date") {
			dispatch({ type: "update_times", date: value })
		}

		if (submitAttempted) {
			setErrors(validate(nextFields))
		}
	}

	const handleSubmit = (event) => {
		event.preventDefault()
		setSubmitAttempted(true)
		const validationErrors = validate(fields)
		setErrors(validationErrors)

		if (Object.keys(validationErrors).length === 0) {
			submitForm(fields)
		}
	}

	const isValid = Object.keys(validate(fields)).length === 0

	return (
		<form
			className="booking-form"
			onSubmit={handleSubmit}
			noValidate
			aria-label="Reserve a table"
		>
			<div className="booking-form__field">
				<label htmlFor="res-date">Choose date</label>
				<input
					type="date"
					id="res-date"
					name="date"
					value={fields.date}
					onChange={handleChange}
					min={todayISO()}
					aria-required="true"
					aria-invalid={Boolean(errors.date)}
					aria-describedby={errors.date ? "res-date-error" : undefined}
				/>
				{errors.date && (
					<p className="booking-form__error" id="res-date-error" role="alert">
						{errors.date}
					</p>
				)}
			</div>

			<div className="booking-form__field">
				<label htmlFor="res-time">Choose time</label>
				<select
					id="res-time"
					name="time"
					value={fields.time}
					onChange={handleChange}
					aria-required="true"
					aria-invalid={Boolean(errors.time)}
					aria-describedby={errors.time ? "res-time-error" : undefined}
				>
					<option value="">Select a time</option>
					{availableTimes.map((time) => (
						<option key={time} value={time}>
							{time}
						</option>
					))}
				</select>
				{errors.time && (
					<p className="booking-form__error" id="res-time-error" role="alert">
						{errors.time}
					</p>
				)}
			</div>

			<div className="booking-form__field">
				<label htmlFor="guests">Number of guests</label>
				<input
					type="number"
					id="guests"
					name="guests"
					placeholder="1"
					min="1"
					max="10"
					value={fields.guests}
					onChange={handleChange}
					aria-required="true"
					aria-invalid={Boolean(errors.guests)}
					aria-describedby={errors.guests ? "guests-error" : undefined}
				/>
				{errors.guests && (
					<p className="booking-form__error" id="guests-error" role="alert">
						{errors.guests}
					</p>
				)}
			</div>

			<div className="booking-form__field">
				<label htmlFor="occasion">Occasion</label>
				<select
					id="occasion"
					name="occasion"
					value={fields.occasion}
					onChange={handleChange}
					aria-required="true"
					aria-invalid={Boolean(errors.occasion)}
					aria-describedby={errors.occasion ? "occasion-error" : undefined}
				>
					<option value="">Select an occasion</option>
					{OCCASIONS.map((occasion) => (
						<option key={occasion} value={occasion}>
							{occasion}
						</option>
					))}
				</select>
				{errors.occasion && (
					<p className="booking-form__error" id="occasion-error" role="alert">
						{errors.occasion}
					</p>
				)}
			</div>

			<button
				type="submit"
				className="button button--primary"
				disabled={submitAttempted && !isValid}
			>
				Make Your reservation
			</button>
		</form>
	)
}

BookingForm.propTypes = {
	availableTimes: PropTypes.arrayOf(PropTypes.string).isRequired,
	dispatch: PropTypes.func.isRequired,
	submitForm: PropTypes.func.isRequired,
}
