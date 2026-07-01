import React from 'react';
import PropTypes from 'prop-types';
import BookingForm from '../components/BookingForm';

export default function BookingPage({ availableTimes, dispatch, submitForm }) {
  return (
    <section className="booking-page" aria-labelledby="booking-heading">
      <h1 id="booking-heading">Reserve a table</h1>
      <p>Fill in the form below and we'll have a table ready for you.</p>
      <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
    </section>
  );
}

BookingPage.propTypes = {
  availableTimes: PropTypes.arrayOf(PropTypes.string).isRequired,
  dispatch: PropTypes.func.isRequired,
  submitForm: PropTypes.func.isRequired,
};
