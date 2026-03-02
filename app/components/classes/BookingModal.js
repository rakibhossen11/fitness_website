import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';

export default function BookingModal({ class: classData, onClose }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(null);

  const onSubmit = (data) => {
    console.log('Booking data:', data);
    // Handle booking submission
    alert('Booking confirmed! Check your email for details.');
    onClose();
  };

  const dates = ['Mon 15', 'Wed 17', 'Fri 19']; // Example dates

  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div
        className="modal-content"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          <FaTimes />
        </button>

        <h2>Book {classData.name}</h2>

        {bookingStep === 1 && (
          <div className="booking-step">
            <h3>Select Date & Time</h3>
            <div className="date-grid">
              {dates.map((date) => (
                <button
                  key={date}
                  className={`date-btn ${selectedDate === date ? 'selected' : ''}`}
                  onClick={() => setSelectedDate(date)}
                >
                  {date}
                </button>
              ))}
            </div>
            <button
              className="btn-primary"
              disabled={!selectedDate}
              onClick={() => setBookingStep(2)}
            >
              Next
            </button>
          </div>
        )}

        {bookingStep === 2 && (
          <form onSubmit={handleSubmit(onSubmit)}>
            <h3>Your Information</h3>
            
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                {...register('name', { required: 'Name is required' })}
              />
              {errors.name && <span className="error">{errors.name.message}</span>}
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
              />
              {errors.email && <span className="error">{errors.email.message}</span>}
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                {...register('phone', { required: 'Phone is required' })}
              />
              {errors.phone && <span className="error">{errors.phone.message}</span>}
            </div>

            <div className="form-actions">
              <button type="button" onClick={() => setBookingStep(1)}>
                Back
              </button>
              <button type="submit" className="btn-primary">
                Confirm Booking
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}