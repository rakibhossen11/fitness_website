"use client"
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { 
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock,
  FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn,
  FaYoutube, FaPaperPlane, FaCheckCircle, FaRegClock,
  FaTrain, FaCar, FaBicycle, FaParking
} from 'react-icons/fa';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preferredContact: 'email'
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: ''
  });

  const [activeFaq, setActiveFaq] = useState(null);

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.1 }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitted: true, success: false, message: 'Sending...' });

    // Simulate form submission
    setTimeout(() => {
      setFormStatus({
        submitted: true,
        success: true,
        message: 'Thank you! We\'ll get back to you within 24 hours.'
      });
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormStatus({ submitted: false, success: false, message: '' });
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          preferredContact: 'email'
        });
      }, 3000);
    }, 1500);
  };

  // Contact methods
  const contactMethods = [
    {
      icon: <FaMapMarkerAlt className="text-2xl" />,
      title: 'Visit Us',
      details: ['123 Fitness Street', 'New York, NY 10001', 'United States'],
      action: 'Get Directions',
      link: 'https://maps.google.com',
      color: 'red'
    },
    {
      icon: <FaPhone className="text-2xl" />,
      title: 'Call Us',
      details: ['Main: +1 (555) 123-4567', 'Support: +1 (555) 765-4321', '24/7 Helpline: +1 (555) 000-9999'],
      action: 'Call Now',
      link: 'tel:+15551234567',
      color: 'blue'
    },
    {
      icon: <FaEnvelope className="text-2xl" />,
      title: 'Email Us',
      details: ['info@fitnesshub.com', 'support@fitnesshub.com', 'careers@fitnesshub.com'],
      action: 'Send Email',
      link: 'mailto:info@fitnesshub.com',
      color: 'green'
    },
    {
      icon: <FaClock className="text-2xl" />,
      title: 'Working Hours',
      details: ['Monday - Friday: 5:00 AM - 11:00 PM', 'Saturday: 7:00 AM - 9:00 PM', 'Sunday: 8:00 AM - 8:00 PM'],
      action: 'View Schedule',
      link: '/schedule',
      color: 'purple'
    }
  ];

  // FAQ data
  const faqs = [
    {
      question: 'Do I need to book an appointment to visit the gym?',
      answer: 'No appointment needed! You\'re welcome to visit during our operating hours. However, if you\'d like a personal tour with a trainer, we recommend booking in advance.',
      category: 'general'
    },
    {
      question: 'What should I bring for my first visit?',
      answer: 'Bring comfortable workout clothes, athletic shoes, a water bottle, and a towel. We\'ll provide everything else! Don\'t forget your ID for registration.',
      category: 'general'
    },
    {
      question: 'Is there parking available?',
      answer: 'Yes! We have a free parking lot for members with 50+ spaces, including designated spots for disabled visitors.',
      category: 'facilities'
    },
    {
      question: 'Can I freeze my membership?',
      answer: 'Yes, you can freeze your membership for up to 3 months per year. Please contact our support team for assistance.',
      category: 'membership'
    },
    {
      question: 'Are there shower facilities?',
      answer: 'Absolutely! We have clean, modern locker rooms with showers, changing areas, and complimentary toiletries.',
      category: 'facilities'
    },
    {
      question: 'Do you offer trial memberships?',
      answer: 'Yes! We offer a 7-day free trial for new members. You can sign up online or visit us in person.',
      category: 'membership'
    }
  ];

  // Social media links
  const socialLinks = [
    { icon: <FaFacebookF />, name: 'Facebook', href: '#', color: 'bg-blue-600' },
    { icon: <FaTwitter />, name: 'Twitter', href: '#', color: 'bg-blue-400' },
    { icon: <FaInstagram />, name: 'Instagram', href: '#', color: 'bg-pink-600' },
    { icon: <FaLinkedinIn />, name: 'LinkedIn', href: '#', color: 'bg-blue-700' },
    { icon: <FaYoutube />, name: 'YouTube', href: '#', color: 'bg-red-600' }
  ];

  // Transportation options
  const transportOptions = [
    { icon: <FaTrain />, text: 'Subway: 5 min walk from Grand Central', color: 'red' },
    { icon: <FaCar />, text: 'Parking: Free parking available', color: 'blue' },
    { icon: <FaBicycle />, text: 'Bike racks: Located at front entrance', color: 'green' },
    { icon: <FaParking />, text: 'Valet: Available on weekends', color: 'purple' }
  ];

  return (
    <main className="min-h-screen bg-white pt-20">
      {/* Page Header */}
      <section className="relative h-[300px] md:h-[400px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Contact Fitness Hub"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70" />
        
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
                Get in Touch
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
                Contact <span className="text-red-500">Us</span>
              </h1>
              <p className="text-gray-300 text-lg max-w-2xl">
                Have questions? We're here to help. Reach out to us anytime and our team will get back to you within 24 hours.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="absolute bottom-6 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Link href="/" className="hover:text-red-500 transition">Home</Link>
              <span>/</span>
              <span className="text-white">Contact</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className={`w-14 h-14 bg-${method.color}-100 rounded-xl flex items-center justify-center mb-4 text-${method.color}-500`}>
                  {method.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{method.title}</h3>
                <div className="space-y-1 mb-4">
                  {method.details.map((detail, i) => (
                    <p key={i} className="text-gray-600 text-sm">{detail}</p>
                  ))}
                </div>
                <Link 
                  href={method.link}
                  className={`inline-flex items-center gap-2 text-${method.color}-500 font-semibold hover:gap-3 transition-all text-sm`}
                >
                  {method.action} <FaPaperPlane className="text-xs" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Map and Form Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="sticky top-24">
                <h2 className="text-2xl font-bold mb-6">Find Us Here</h2>
                <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                    alt="Map location"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gray-900/20" />
                  
                  {/* Map Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white p-4 rounded-xl shadow-xl max-w-xs">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center text-red-500">
                          <FaMapMarkerAlt />
                        </div>
                        <div>
                          <h4 className="font-bold">Fitness Hub</h4>
                          <p className="text-sm text-gray-600">123 Fitness Street, NY</p>
                        </div>
                      </div>
                      <Link 
                        href="https://maps.google.com"
                        className="block text-center bg-red-500 text-white py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition"
                      >
                        Open in Google Maps
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Transportation Info */}
                <div className="mt-6 bg-gray-50 p-6 rounded-2xl">
                  <h3 className="font-bold mb-4">Getting Here</h3>
                  <div className="space-y-3">
                    {transportOptions.map((option, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`w-8 h-8 bg-${option.color}-100 rounded-lg flex items-center justify-center text-${option.color}-500`}>
                          {option.icon}
                        </div>
                        <span className="text-sm text-gray-600">{option.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
              
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
                {/* Success Message */}
                {formStatus.submitted && formStatus.success && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3"
                  >
                    <FaCheckCircle className="text-green-500 text-xl" />
                    <span className="text-green-700">{formStatus.message}</span>
                  </motion.div>
                )}

                {/* Name Field */}
                <div className="mb-6">
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email Field */}
                <div className="mb-6">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Phone Field */}
                <div className="mb-6">
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                {/* Subject Field */}
                <div className="mb-6">
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value="">Select a subject</option>
                    <option value="membership">Membership Inquiry</option>
                    <option value="classes">Class Information</option>
                    <option value="personal-training">Personal Training</option>
                    <option value="billing">Billing Question</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Preferred Contact Method */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Preferred Contact Method
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="email"
                        checked={formData.preferredContact === 'email'}
                        onChange={handleInputChange}
                        className="text-red-500"
                      />
                      <span className="text-sm text-gray-600">Email</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="phone"
                        checked={formData.preferredContact === 'phone'}
                        onChange={handleInputChange}
                        className="text-red-500"
                      />
                      <span className="text-sm text-gray-600">Phone</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="text"
                        checked={formData.preferredContact === 'text'}
                        onChange={handleInputChange}
                        className="text-red-500"
                      />
                      <span className="text-sm text-gray-600">Text</span>
                    </label>
                  </div>
                </div>

                {/* Message Field */}
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="How can we help you?"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={formStatus.submitted}
                  className={`w-full bg-red-500 text-white py-4 rounded-lg font-semibold text-lg transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/25 flex items-center justify-center gap-2 ${
                    formStatus.submitted ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {formStatus.submitted ? (
                    <>Sending...</>
                  ) : (
                    <>
                      Send Message <FaPaperPlane />
                    </>
                  )}
                </button>

                {/* Privacy Notice */}
                <p className="text-xs text-gray-500 text-center mt-4">
                  By submitting this form, you agree to our privacy policy and terms of service.
                  We'll never share your information with third parties.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              Frequently Asked <span className="text-red-500">Questions</span>
            </h2>
            <p className="text-gray-600">
              Find quick answers to common questions about our gym and services.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition"
                >
                  <span className="font-semibold text-gray-800">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      activeFaq === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {activeFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600">{faq.answer}</p>
                    <span className="inline-block mt-2 text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                      {faq.category}
                    </span>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Connect With Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Connect With Us on Social Media
                </h3>
                <p className="text-gray-400 mb-6">
                  Follow us for daily fitness tips, workout videos, and community highlights. 
                  Tag us in your posts for a chance to be featured!
                </p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social, index) => (
                    <Link
                      key={index}
                      href={social.href}
                      className={`w-12 h-12 ${social.color} rounded-xl flex items-center justify-center text-white hover:scale-110 transition-transform`}
                      aria-label={social.name}
                    >
                      {social.icon}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="relative h-48 md:h-auto">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="w-16 h-16 bg-gray-700 rounded-lg overflow-hidden">
                        <Image
                          src={`https://images.unsplash.com/photo-${i === 1 ? '1534438327276' : i === 2 ? '1549060279' : '1571019613454'}?w=100&auto=format`}
                          alt="Social feed"
                          width={64}
                          height={64}
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white text-xl">
                  ⚡
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">24/7 Emergency Support</h4>
                  <p className="text-gray-600 text-sm">For urgent issues, call our 24/7 helpline</p>
                </div>
              </div>
              <Link 
                href="tel:+15550009999"
                className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition flex items-center gap-2"
              >
                <FaPhone /> +1 (555) 000-9999
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}