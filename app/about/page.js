"use client"
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { 
  FaDumbbell, FaHeartbeat, FaUsers, FaClock, 
  FaAward, FaTrophy, FaMedal, FaLeaf,
  FaCheckCircle, FaArrowRight, FaQuoteLeft,
  FaRegCalendarCheck, FaUserFriends, FaRegSmile,
  FaRegLightbulb, FaRegHeart, FaHandsHelping
} from 'react-icons/fa';
import { GiStrong, GiWeightLiftingUp, GiYogaPose } from 'react-icons/gi';

export default function AboutPage() {
  const [activeYear, setActiveYear] = useState(0);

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

  // Company stats
  const stats = [
    { icon: <FaUsers />, value: '5000+', label: 'Happy Members', color: 'red' },
    { icon: <FaAward />, value: '15+', label: 'Years Experience', color: 'blue' },
    { icon: <FaTrophy />, value: '25+', label: 'Awards Won', color: 'green' },
    { icon: <FaHeartbeat />, value: '50+', label: 'Weekly Classes', color: 'purple' },
    { icon: <GiStrong />, value: '20+', label: 'Expert Trainers', color: 'yellow' },
    { icon: <FaRegSmile />, value: '98%', label: 'Satisfaction Rate', color: 'indigo' }
  ];

  // Core values
  const values = [
    {
      icon: <FaHandsHelping className="text-3xl" />,
      title: 'Community First',
      description: 'We believe in the power of community. Everyone supports each other in their fitness journey.',
      color: 'red'
    },
    {
      icon: <FaRegLightbulb className="text-3xl" />,
      title: 'Continuous Innovation',
      description: 'Always updating equipment and classes to provide the best fitness experience.',
      color: 'blue'
    },
    {
      icon: <FaRegHeart className="text-3xl" />,
      title: 'Passion for Fitness',
      description: 'Our team lives and breathes fitness, bringing that passion to every session.',
      color: 'green'
    },
    {
      icon: <FaLeaf className="text-3xl" />,
      title: 'Holistic Approach',
      description: 'We focus on overall wellness - mind, body, and spirit.',
      color: 'purple'
    }
  ];

  // Timeline data
  const timeline = [
    {
      year: '2014',
      title: 'The Beginning',
      description: 'Fitness Hub was founded with a vision to create a welcoming space for all fitness levels.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format',
      achievements: ['First location opened', '100+ founding members', '5 expert trainers']
    },
    {
      year: '2016',
      title: 'Expansion',
      description: 'Added group classes and expanded our facilities to accommodate growing membership.',
      image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&auto=format',
      achievements: ['Group studio added', '500+ active members', '10+ class types']
    },
    {
      year: '2018',
      title: 'Recognition',
      description: 'Received "Best Gym in the City" award and introduced specialized training programs.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format',
      achievements: ['Best Gym Award 2018', 'Personal training launch', 'Nutrition services']
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Launched virtual classes and mobile app to serve members during challenging times.',
      image: 'https://images.unsplash.com/photo-1581009146145-b4ef050c2e1e?w=800&auto=format',
      achievements: ['Virtual classes launch', 'Mobile app release', 'Online coaching']
    },
    {
      year: '2024',
      title: 'Today & Beyond',
      description: 'Now serving thousands of members with state-of-the-art facilities and expert guidance.',
      image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&auto=format',
      achievements: ['3 locations', '5000+ members', '50+ weekly classes']
    }
  ];

  // Team culture highlights
  const culture = [
    {
      icon: <FaUserFriends />,
      stat: '20+',
      label: 'Diverse Trainers',
      description: 'From yoga instructors to strength coaches'
    },
    {
      icon: <FaRegCalendarCheck />,
      stat: '100+',
      label: 'Monthly Events',
      description: 'Workshops, challenges, and social gatherings'
    },
    {
      icon: <FaHandsHelping />,
      stat: '1000+',
      label: 'Hours Volunteered',
      description: 'Giving back to our community'
    }
  ];

  // Certifications
  const certifications = [
    { name: 'ACE Certified', year: '2024', image: '/cert1.png' },
    { name: 'NASM Partner', year: '2024', image: '/cert2.png' },
    { name: 'AFAA Approved', year: '2024', image: '/cert3.png' },
    { name: 'ISSA Recognized', year: '2024', image: '/cert4.png' }
  ];

  return (
    <main className="min-h-screen bg-white pt-20">
      {/* Page Header */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1581009146145-b4ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="About Fitness Hub"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/80 to-gray-900/70" />
        
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
                Our Story
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
                About <span className="text-red-500">Fitness Hub</span>
              </h1>
              <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
                Since 2014, we've been dedicated to helping people transform their lives through fitness. 
                More than just a gym, we're a community of passionate individuals supporting each other.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="absolute bottom-8 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Link href="/" className="hover:text-red-500 transition">Home</Link>
              <span>/</span>
              <span className="text-white">About Us</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 bg-${stat.color}-100 rounded-xl text-${stat.color}-500 mb-3`}>
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition"
            >
              <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl text-red-500">🎯</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To empower individuals to achieve their fitness goals through expert guidance, 
                state-of-the-art facilities, and a supportive community that celebrates every victory, 
                big or small.
              </p>
              <div className="mt-6 flex items-center gap-2 text-red-500">
                <span className="font-semibold">Making fitness accessible to all</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <span className="text-3xl text-blue-500">👁️</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To become the leading fitness community that sets the standard for holistic wellness, 
                innovation, and inclusivity, transforming lives one workout at a time.
              </p>
              <div className="mt-6 flex items-center gap-2 text-blue-500">
                <span className="font-semibold">Redefining fitness excellence</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
              What We Believe
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              Our Core <span className="text-red-500">Values</span>
            </h2>
            <p className="text-gray-600 text-lg">
              These principles guide everything we do, from how we train to how we treat our members.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-gray-50 p-8 rounded-2xl hover:shadow-lg transition"
              >
                <div className={`w-16 h-16 bg-${value.color}-100 rounded-xl flex items-center justify-center mb-6 text-${value.color}-500`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              The Fitness Hub <span className="text-red-500">Timeline</span>
            </h2>
            <p className="text-gray-600 text-lg">
              From a small gym to a community landmark - our story of growth and dedication.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-red-200 hidden lg:block" />

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`relative mb-12 lg:mb-0 lg:pb-12 ${
                  index === timeline.length - 1 ? '' : 'lg:mb-12'
                }`}
              >
                <div className={`flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}>
                  {/* Year marker */}
                  <div className="lg:w-1/2 flex justify-center lg:justify-end lg:pr-12">
                    <div className="bg-red-500 text-white px-6 py-3 rounded-full font-bold text-xl">
                      {item.year}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:w-1/2 lg:pl-12">
                    <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition group">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="md:w-1/3">
                          <div className="relative h-32 w-32 rounded-lg overflow-hidden">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-cover group-hover:scale-110 transition"
                            />
                          </div>
                        </div>
                        <div className="md:w-2/3">
                          <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                          <p className="text-gray-600 mb-4">{item.description}</p>
                          <ul className="space-y-1">
                            {item.achievements.map((achievement, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm text-gray-500">
                                <FaCheckCircle className="text-green-500" />
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile timeline line */}
                {index < timeline.length - 1 && (
                  <div className="lg:hidden absolute left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-red-200 mt-4" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                More Than Just a <span className="text-red-500">Gym</span>
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                We've created an environment where everyone feels welcome, supported, and motivated 
                to reach their full potential.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  'Certified trainers with years of experience',
                  'State-of-the-art equipment and facilities',
                  'Wide variety of classes for all levels',
                  'Supportive community atmosphere',
                  'Flexible membership options',
                  'Clean and safe environment'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <FaCheckCircle className="text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/membership"
                className="inline-flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition"
              >
                Start Your Journey <FaArrowRight />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative h-48 rounded-2xl overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&auto=format"
                      alt="Gym interior"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-64 rounded-2xl overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&auto=format"
                      alt="Training session"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="relative h-64 rounded-2xl overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format"
                      alt="Gym equipment"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-48 rounded-2xl overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format"
                      alt="Yoga class"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-red-500 text-white p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold">10+</div>
                <div className="text-sm opacity-90">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
              Our Culture
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              More Than a Gym, <span className="text-red-500">It's Family</span>
            </h2>
            <p className="text-gray-600 text-lg">
              We've built a community where everyone supports each other, celebrates victories, 
              and pushes through challenges together.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {culture.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl text-center hover:shadow-lg transition"
              >
                <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-red-500 text-2xl">
                  {item.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{item.stat}</div>
                <div className="font-semibold mb-2">{item.label}</div>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Highlight */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
              Member Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              What Our <span className="text-red-500">Members Say</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-8 rounded-2xl relative"
              >
                <FaQuoteLeft className="absolute top-6 right-6 text-4xl text-red-200" />
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden">
                    <Image
                      src={`https://images.unsplash.com/photo-${index === 0 ? '1494790108777-1a6b3a5b7f8a' : '1500648767791-00dcc994a43e'}?w=200&auto=format`}
                      alt="Member"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{index === 0 ? 'Jennifer Lee' : 'Marcus Chen'}</h4>
                    <p className="text-sm text-gray-500">Member since {index === 0 ? '2022' : '2021'}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  {index === 0 
                    ? '"Fitness Hub changed my life! The trainers are amazing and the community is so supportive. I\'ve lost 30 pounds and gained so much confidence."'
                    : '"The best gym I\'ve ever joined. State-of-the-art equipment, expert trainers, and a welcoming atmosphere. Highly recommended!"'
                  }
                </p>
                <div className="mt-4 flex items-center gap-1 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 text-red-500 font-semibold hover:gap-3 transition"
            >
              Read More Success Stories <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Our <span className="text-red-500">Certifications</span>
            </h2>
            <p className="text-gray-600">
              We're proud to be recognized by leading fitness organizations
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="flex flex-wrap justify-center gap-8"
          >
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white px-8 py-4 rounded-xl shadow-md flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center text-red-500 font-bold">
                  ✓
                </div>
                <div>
                  <div className="font-semibold">{cert.name}</div>
                  <div className="text-xs text-gray-500">{cert.year}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-16 bg-gradient-to-r from-red-500 to-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Become Part of Our Story
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of members who've already transformed their lives at Fitness Hub. 
              Your journey starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/membership"
                className="bg-white text-red-500 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition hover:scale-105"
              >
                Join Now
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-red-500 transition"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}