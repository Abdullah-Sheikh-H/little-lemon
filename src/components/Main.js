import React, { useReducer } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Home from '../pages/Home';
import BookingPage from '../pages/BookingPage';
import ConfirmedBooking from './ConfirmedBooking';
import NotFound from '../pages/NotFound';
import { initializeTimes, updateTimes } from '../reducers';
import { submitAPI } from '../api';

export default function Main() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const navigate = useNavigate();

  function submitForm(formData) {
    const success = submitAPI(formData);
    if (success) {
      navigate('/booking-confirmed', { state: { booking: formData } });
    }
  }

  return (
    <main className="main">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/booking"
          element={<BookingPage availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />}
        />
        <Route path="/booking-confirmed" element={<ConfirmedBooking />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}
