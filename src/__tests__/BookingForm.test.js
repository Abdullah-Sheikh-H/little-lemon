import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm, { validate } from '../components/BookingForm';

describe('BookingForm', () => {
  it('renders the "Choose date" label as static text', () => {
    render(
      <BookingForm availableTimes={['17:00', '18:00']} dispatch={jest.fn()} submitForm={jest.fn()} />
    );
    const dateLabel = screen.getByText('Choose date');
    expect(dateLabel).toBeInTheDocument();
  });

  it('renders the submit button with an accessible name', () => {
    render(
      <BookingForm availableTimes={['17:00', '18:00']} dispatch={jest.fn()} submitForm={jest.fn()} />
    );
    expect(screen.getByRole('button', { name: /make your reservation/i })).toBeInTheDocument();
  });

  it('does not call submitForm when required fields are missing', async () => {
    const submitForm = jest.fn();
    const user = userEvent.setup();
    render(<BookingForm availableTimes={['17:00']} dispatch={jest.fn()} submitForm={submitForm} />);

    await user.click(screen.getByRole('button', { name: /make your reservation/i }));

    expect(submitForm).not.toHaveBeenCalled();
    expect(screen.getByText(/please choose a time/i)).toBeInTheDocument();
  });

  it('calls submitForm with the form data when all fields are valid', async () => {
    const submitForm = jest.fn();
    const user = userEvent.setup();
    render(<BookingForm availableTimes={['17:00']} dispatch={jest.fn()} submitForm={submitForm} />);

    await user.selectOptions(screen.getByLabelText(/choose time/i), '17:00');
    await user.clear(screen.getByLabelText(/number of guests/i));
    await user.type(screen.getByLabelText(/number of guests/i), '4');
    await user.selectOptions(screen.getByLabelText(/occasion/i), 'Birthday');
    await user.click(screen.getByRole('button', { name: /make your reservation/i }));

    expect(submitForm).toHaveBeenCalledTimes(1);
    expect(submitForm).toHaveBeenCalledWith(
      expect.objectContaining({ time: '17:00', guests: '4', occasion: 'Birthday' })
    );
  });
});

describe('validate', () => {
  it('flags a guest count outside the allowed range', () => {
    const errors = validate({ date: '2099-01-01', time: '18:00', guests: '11', occasion: 'Birthday' });
    expect(errors.guests).toBeDefined();
  });

  it('returns no errors for valid fields', () => {
    const errors = validate({ date: '2099-01-01', time: '18:00', guests: '4', occasion: 'Birthday' });
    expect(Object.keys(errors)).toHaveLength(0);
  });
});
