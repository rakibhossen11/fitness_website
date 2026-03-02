"use client"
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { 
  FaDumbbell, FaHeartbeat, FaUsers, FaClock, 
  FaQuoteRight, FaArrowRight, FaCheckCircle, 
  FaStar, FaMapMarkerAlt, FaPhone, FaEnvelope,
  FaRegCalendarCheck, FaUserFriends, FaAward, 
  FaBicycle, FaRunning, FaAppleAlt, FaRegClock,
  FaRegLightbulb, FaRegSmile, FaRegHeart
} from 'react-icons/fa';
import { GiStrong, GiWeightLiftingUp, GiBoxingRing, GiMeditation } from 'react-icons/gi';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedClass, setSelectedClass] = useState(null);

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

  // Features data
  const features = [
    {
      icon: <GiStrong className="text-3xl" />,
      title: 'Expert Trainers',
      description: 'Certified professionals with years of experience',
      color: 'red',
      stats: '15+ Trainers'
    },
    {
      icon: <FaDumbbell className="text-3xl" />,
      title: 'Modern Equipment',
      description: 'State-of-the-art machines and free weights',
      color: 'blue',
      stats: '50+ Machines'
    },
    {
      icon: <FaHeartbeat className="text-3xl" />,
      title: 'Group Classes',
      description: 'Fun and motivating workout sessions',
      color: 'green',
      stats: '20+ Weekly'
    },
    {
      icon: <FaUsers className="text-3xl" />,
      title: 'Supportive Community',
      description: 'Join thousands of like-minded members',
      color: 'purple',
      stats: '2000+ Members'
    }
  ];

  // Classes data
  const classes = [
    {
      id: 1,
      name: 'HIIT Training',
      category: 'hiit',
      level: 'Advanced',
      duration: '45 min',
      calories: '500-700',
      trainer: 'Alex Thompson',
      image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&auto=format',
      schedule: ['Mon 7:00 AM', 'Wed 7:00 AM', 'Fri 7:00 AM'],
      spots: 8,
      color: 'from-red-500 to-red-600',
      icon: <GiWeightLiftingUp />
    },
    {
      id: 2,
      name: 'Yoga Flow',
      category: 'yoga',
      level: 'All Levels',
      duration: '60 min',
      calories: '200-400',
      trainer: 'Sarah Chen',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format',
      schedule: ['Tue 6:00 PM', 'Thu 6:00 PM', 'Sat 9:00 AM'],
      spots: 15,
      color: 'from-green-500 to-green-600',
      icon: <GiMeditation />
    },
    {
      id: 3,
      name: 'Strength Training',
      category: 'strength',
      level: 'Intermediate',
      duration: '50 min',
      calories: '400-600',
      trainer: 'Mike Johnson',
      image: 'https://images.unsplash.com/photo-1532384748853-8f54a8f476e2?w=800&auto=format',
      schedule: ['Mon 5:00 PM', 'Wed 5:00 PM', 'Fri 5:00 PM'],
      spots: 10,
      color: 'from-blue-500 to-blue-600',
      icon: <GiStrong />
    },
    {
      id: 4,
      name: 'Cardio Blast',
      category: 'cardio',
      level: 'Beginner',
      duration: '40 min',
      calories: '400-500',
      trainer: 'Emma Davis',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format',
      schedule: ['Tue 9:00 AM', 'Thu 9:00 AM', 'Sat 10:00 AM'],
      spots: 12,
      color: 'from-yellow-500 to-yellow-600',
      icon: <FaRunning />
    },
    {
      id: 5,
      name: 'Spinning',
      category: 'cardio',
      level: 'Intermediate',
      duration: '45 min',
      calories: '500-800',
      trainer: 'Chris Martinez',
      image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&auto=format',
      schedule: ['Mon 6:00 PM', 'Wed 6:00 PM', 'Fri 6:00 PM'],
      spots: 6,
      color: 'from-orange-500 to-orange-600',
      icon: <FaBicycle />
    },
    {
      id: 6,
      name: 'Boxing',
      category: 'hiit',
      level: 'Advanced',
      duration: '60 min',
      calories: '600-900',
      trainer: 'James Wilson',
      image: 'https://images.unsplash.com/photo-1552074284-5e88ef1aef18?w=800&auto=format',
      schedule: ['Tue 7:00 PM', 'Thu 7:00 PM', 'Sat 11:00 AM'],
      spots: 8,
      color: 'from-red-600 to-red-700',
      icon: <GiBoxingRing />
    }
  ];

  // Trainers data
  const trainers = [
    {
      name: 'Alex Thompson',
      role: 'Head HIIT Coach',
      specialty: 'HIIT & CrossFit',
      experience: '8 years',
      image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=800&auto=format',
      social: { ig: '#', fb: '#', tw: '#' },
      achievements: ['Certified CrossFit Trainer', 'Former Athlete'],
      color: 'red'
    },
    {
      name: 'Sarah Chen',
      role: 'Lead Yoga Instructor',
      specialty: 'Vinyasa & Hatha',
      experience: '10 years',
      image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=800&auto=format',
      social: { ig: '#', fb: '#', tw: '#' },
      achievements: ['RYT 500 Certified', 'Holistic Health Coach'],
      color: 'green'
    },
    {
      name: 'Mike Johnson',
      role: 'Strength Coach',
      specialty: 'Powerlifting',
      experience: '12 years',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format',
      social: { ig: '#', fb: '#', tw: '#' },
      achievements: ['Powerlifting Champion', 'Nutrition Specialist'],
      color: 'blue'
    },
    {
      name: 'Emma Davis',
      role: 'Cardio Specialist',
      specialty: 'Spinning & HIIT',
      experience: '6 years',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&auto=format',
      social: { ig: '#', fb: '#', tw: '#' },
      achievements: ['Spinning Instructor', 'Marathon Runner'],
      color: 'purple'
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      name: 'Jennifer Lee',
      role: 'Member since 2022',
      text: 'Best gym I\'ve ever joined! The trainers are amazing and the community is so supportive. Lost 30 pounds in 6 months!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108777-1a6b3a5b7f8a?w=200&h=200&fit=crop',
      achievement: '30 lbs lost',
      color: 'red'
    },
    {
      name: 'Marcus Chen',
      role: 'CrossFit Athlete',
      text: 'The equipment is top-notch and the classes are challenging but fun. My strength has improved dramatically.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
      achievement: '200% strength gain',
      color: 'blue'
    },
    {
      name: 'Sarah Williams',
      role: 'Yoga Enthusiast',
      text: 'I love the variety of classes. From yoga to HIIT, there\'s something for everyone. The instructors are world-class.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
      achievement: 'Flexibility master',
      color: 'green'
    }
  ];

  // Membership plans
  const plans = [
    {
      name: 'Basic',
      price: '29',
      period: 'month',
      description: 'Perfect for beginners',
      features: [
        'Gym Access (6am-10pm)',
        'Locker Room Access',
        '1 Fitness Consultation',
        'Mobile App Access',
        'Basic Equipment'
      ],
      color: 'gray',
      popular: false
    },
    {
      name: 'Premium',
      price: '49',
      period: 'month',
      description: 'Most popular choice',
      features: [
        '24/7 Gym Access',
        'All Group Classes',
        '2 PT Sessions/month',
        'Nutrition Guide',
        'Towel Service',
        'Sauna Access'
      ],
      color: 'red',
      popular: true
    },
    {
      name: 'Elite',
      price: '79',
      period: 'month',
      description: 'Ultimate fitness experience',
      features: [
        'All Premium Features',
        'Unlimited PT Sessions',
        'Recovery Zone Access',
        'Protein Bar Included',
        '2 Guest Passes/month',
        'Priority Booking'
      ],
      color: 'purple',
      popular: false
    }
  ];

  // Gallery images
  const gallery = [
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format',
    'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&auto=format',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&auto=format',
    'https://images.unsplash.com/photo-1581009146145-b4ef050c2e1e?w=600&auto=format',
    'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600&auto=format',
    'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=600&auto=format'
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      {/* <HeroSection /> */}

      {/* Trust Badges */}
      <section className="bg-gray-50 py-12 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <FaAward className="text-3xl text-red-500" />, text: 'Award Winning' },
              { icon: <FaUserFriends className="text-3xl text-blue-500" />, text: 'Expert Team' },
              { icon: <FaRegCalendarCheck className="text-3xl text-green-500" />, text: 'Flexible Hours' },
              { icon: <FaRegHeart className="text-3xl text-purple-500" />, text: '100% Satisfaction' }
            ].map((badge, index) => (
              <div key={index} className="flex items-center gap-3 justify-center md:justify-start">
                {badge.icon}
                <span className="font-semibold text-gray-700">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Everything You Need for a
              <span className="text-red-500"> Healthier Life</span>
            </h2>
            <p className="text-gray-600 text-lg">
              We provide state-of-the-art facilities, expert guidance, and a supportive community 
              to help you achieve your fitness goals.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className={`w-16 h-16 bg-${feature.color}-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-${feature.color}-500`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-400">{feature.stats}</span>
                  <span className={`text-${feature.color}-500 group-hover:translate-x-2 transition-transform`}>
                    <FaArrowRight />
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Classes Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
                Popular Classes
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4">
                Find Your Perfect<span className="text-red-500"> Workout</span>
              </h2>
            </div>
            <Link 
              href="/classes" 
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-red-500 font-semibold hover:gap-3 transition-all"
            >
              View All Classes <FaArrowRight />
            </Link>
          </motion.div>

          {/* Class Filters */}
          <motion.div {...fadeInUp} className="flex flex-wrap gap-3 mb-10">
            {['all', 'hiit', 'yoga', 'strength', 'cardio'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full font-medium capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-red-500 text-white shadow-lg shadow-red-500/25'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </motion.div>

          {/* Classes Grid */}
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {classes
              .filter(c => activeTab === 'all' || c.category === activeTab)
              .map((classItem, index) => (
                <motion.div
                  key={classItem.id}
                  variants={fadeInUp}
                  whileHover={{ y: -5 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg cursor-pointer"
                  onClick={() => setSelectedClass(classItem)}
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={classItem.image}
                      alt={classItem.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className={`absolute top-4 right-4 bg-gradient-to-r ${classItem.color} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                      {classItem.level}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${classItem.color} flex items-center justify-center text-white`}>
                        {classItem.icon}
                      </div>
                      <h3 className="text-xl font-bold">{classItem.name}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">with {classItem.trainer}</p>
                    
                    <div className="grid grid-cols-3 gap-2 mb-4 text-sm">
                      <div className="text-center p-2 bg-gray-50 rounded-lg">
                        <FaClock className="mx-auto mb-1 text-red-500" />
                        <span className="text-gray-600">{classItem.duration}</span>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded-lg">
                        <FaRunning className="mx-auto mb-1 text-red-500" />
                        <span className="text-gray-600">{classItem.calories} cal</span>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded-lg">
                        <FaUsers className="mx-auto mb-1 text-red-500" />
                        <span className="text-gray-600">{classItem.spots} spots</span>
                      </div>
                    </div>

                    <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-red-500 transition-colors">
                      Book Now
                    </button>
                  </div>
                </motion.div>
              ))}
          </motion.div>
        </div>
      </section>

      {/* Meet Our Trainers */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
              Our Team
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Meet Our Expert<span className="text-red-500"> Trainers</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Learn from the best in the industry with years of experience and proven results.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {trainers.map((trainer, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div className="relative h-80 rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex gap-2 mb-3">
                        {trainer.achievements.map((achievement, i) => (
                          <span key={i} className="text-xs bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded">
                            {achievement}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-3">
                        {Object.entries(trainer.social).map(([platform, link]) => (
                          <Link
                            key={platform}
                            href={link}
                            className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition"
                          >
                            <span className="text-xs">📱</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center">{trainer.name}</h3>
                <p className={`text-${trainer.color}-500 text-center`}>{trainer.role}</p>
                <p className="text-gray-600 text-sm text-center">{trainer.specialty}</p>
                <p className="text-gray-400 text-xs text-center mt-1">{trainer.experience} experience</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
              Pricing
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Choose Your<span className="text-red-500"> Perfect Plan</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Flexible membership options designed to fit your lifestyle and fitness goals.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className={`relative bg-white rounded-2xl shadow-xl p-8 ${
                  plan.popular ? 'ring-2 ring-red-500 shadow-2xl scale-105 z-10' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-red-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-500 text-sm">{plan.description}</p>
                </div>
                <div className="text-center mb-6">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span className="text-gray-500">/{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <FaCheckCircle className={`text-${plan.color}-500 mt-1 flex-shrink-0`} />
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/membership"
                  className={`block text-center py-3 rounded-lg font-semibold transition ${
                    plan.popular
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'bg-gray-100 text-gray-800 hover:bg-red-500 hover:text-white'
                  }`}
                >
                  Get Started Today
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
              Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              What Our<span className="text-red-500"> Members Say</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Real stories from real people who transformed their lives with us.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-gray-50 p-8 rounded-2xl relative"
              >
                <FaQuoteRight className={`absolute top-6 right-6 text-4xl text-${testimonial.color}-200`} />
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                    <div className="flex gap-1 mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FaStar key={i} className="text-yellow-400 text-sm" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <div className={`inline-block bg-${testimonial.color}-100 text-${testimonial.color}-600 px-3 py-1 rounded-full text-sm font-semibold`}>
                  {testimonial.achievement}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
              Gallery
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Tour Our<span className="text-red-500"> Facilities</span>
            </h2>
            <p className="text-gray-600 text-lg">
              See what awaits you at Fitness Hub - state-of-the-art equipment and premium amenities.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            {gallery.map((image, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                className="relative h-64 rounded-2xl overflow-hidden cursor-pointer group"
              >
                <Image
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="CTA Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-600/90 to-red-700/90" />
        </div>

        <motion.div 
          {...fadeInUp}
          className="relative max-w-4xl mx-auto text-center text-white px-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Life?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join Fitness Hub today and get 30% off your first month. Limited time offer!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/membership"
              className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition hover:scale-105"
            >
              Start Your Journey
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white hover:bg-white hover:text-red-600 px-8 py-4 rounded-lg font-semibold text-lg transition"
            >
              Contact Us
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {[
              { number: '15+', label: 'Years Experience' },
              { number: '5000+', label: 'Happy Members' },
              { number: '50+', label: 'Expert Trainers' },
              { number: '100+', label: 'Weekly Classes' }
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-3xl font-bold">{stat.number}</div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Class Booking Modal */}
      {selectedClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="relative h-64">
              <Image
                src={selectedClass.image}
                alt={selectedClass.name}
                fill
                className="object-cover"
              />
              <button
                onClick={() => setSelectedClass(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition"
              >
                ✕
              </button>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-4">{selectedClass.name}</h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-gray-500">Trainer</p>
                  <p className="font-semibold">{selectedClass.trainer}</p>
                </div>
                <div>
                  <p className="text-gray-500">Duration</p>
                  <p className="font-semibold">{selectedClass.duration}</p>
                </div>
                <div>
                  <p className="text-gray-500">Level</p>
                  <p className="font-semibold">{selectedClass.level}</p>
                </div>
                <div>
                  <p className="text-gray-500">Calories</p>
                  <p className="font-semibold">{selectedClass.calories}</p>
                </div>
              </div>
              <h4 className="font-bold mb-3">Available Schedule</h4>
              <div className="space-y-2 mb-6">
                {selectedClass.schedule.map((time, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span>{time}</span>
                    <span className="text-red-500 font-semibold">{selectedClass.spots} spots left</span>
                  </div>
                ))}
              </div>
              <button className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600">
                Book This Class
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
}