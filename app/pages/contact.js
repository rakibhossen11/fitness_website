import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Form data:', data);
    setIsSubmitting(false);
    reset();
    alert('Message sent successfully!');
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Get in touch with our team</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <div className="info-card">
            <FaMapMarkerAlt className="info-icon" />
            <h3>Visit Us</h3>
            <p>123 Fitness Street<br />New York, NY 10001</p>
          </div>

          <div className="info-card">
            <FaPhone className="info-icon" />
            <h3>Call Us</h3>
            <p>(555) 123-4567<br />(555) 765-4321</p>
          </div>

          <div className="info-card">
            <FaEnvelope className="info-icon" />
            <h3>Email Us</h3>
            <p>info@fitnesshub.com<br />support@fitnesshub.com</p>
          </div>

          <div className="info-card">
            <FaClock className="info-icon" />
            <h3>Hours</h3>
            <p>Mon-Fri: 5am - 11pm<br />Sat-Sun: 7am - 9pm</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                {...register('firstName', { required: 'First name is required' })}
              />
              {errors.firstName && <span className="error">{errors.firstName.message}</span>}
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                {...register('lastName', { required: 'Last name is required' })}
              />
              {errors.lastName && <span className="error">{errors.lastName.message}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
            />
            {errors.email && <span className="error">{errors.email.message}</span>}
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              {...register('phone')}
            />
          </div>

          <div className="form-group">
            <label>Subject</label>
            <select {...register('subject', { required: 'Please select a subject' })}>
              <option value="">Select a subject</option>
              <option value="membership">Membership Inquiry</option>
              <option value="classes">Class Information</option>
              <option value="personal-training">Personal Training</option>
              <option value="other">Other</option>
            </select>
            {errors.subject && <span className="error">{errors.subject.message}</span>}
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              rows="5"
              {...register('message', { required: 'Message is required' })}
            ></textarea>
            {errors.message && <span className="error">{errors.message.message}</span>}
          </div>

          <button 
            type="submit" 
            className="btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>

      <div className="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343003!2d-73.9851076845843!3d40.75889697932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}