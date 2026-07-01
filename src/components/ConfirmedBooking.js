import React from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';

export default function ConfirmedBooking() {
  const location = useLocation();
  const booking = location.state?.booking;

  if (!booking) {
    return <Navigate to="/booking" replace />;
  }

  return (
    <section className="confirmed" aria-labelledby="confirmed-heading">
      <h1 id="confirmed-heading">Booking confirmed!</h1>
      <p>Thank you, your table at Little Lemon is reserved. We look forward to seeing you.</p>
      <dl className="confirmed__details">
        <div>
          <dt>Date</dt>
          <dd>{booking.date}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{booking.time}</dd>
        </div>
        <div>
          <dt>Guests</dt>
          <dd>{booking.guests}</dd>
        </div>
        <div>
          <dt>Occasion</dt>
          <dd>{booking.occasion}</dd>
        </div>
      </dl>
      <Link to="/" className="button button--primary">
        Back to home
      </Link>
    </section>
  );
}
