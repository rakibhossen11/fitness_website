"use client"
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { 
  FaCheckCircle, FaArrowRight, FaClock, FaDumbbell,
  FaHeartbeat, FaUsers, FaCalendarCheck, FaGift,
  FaCreditCard, FaLock, FaShieldAlt, FaHeadset,
  FaRegCreditCard, FaApplePay, FaGooglePay,
  FaQrcode, FaPercent, FaCrown, FaRocket,
  FaUserFriends, FaAward, FaStar, FaMedal,
  FaSpa, FaBicycle, FaRunning, FaSwimmer
} from 'react-icons/fa';
import { GiStrong, GiWeightLiftingUp, GiMeditation, GiBoxingGlove } from 'react-icons/gi';

export default function MembershipPage() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showComparison, setShowComparison] = useState(false);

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

  // Membership plans
  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      tagline: 'Perfect for beginners',
      price: {
        monthly: 29,
        yearly: 290,
        yearlyDiscount: 'Save $58'
      },
      description: 'Essential access for those starting their fitness journey',
      features: [
        { name: 'Gym Access (6am-10pm)', included: true, icon: <FaClock /> },
        { name: 'Locker Room Access', included: true, icon: <FaUsers /> },
        { name: '1 Fitness Consultation', included: true, icon: <FaHeartbeat /> },
        { name: 'Mobile App Access', included: true, icon: <FaCalendarCheck /> },
        { name: 'Basic Equipment', included: true, icon: <FaDumbbell /> },
        { name: 'Group Classes', included: false },
        { name: 'Personal Training', included: false },
        { name: 'Sauna Access', included: false }
      ],
      color: 'gray',
      icon: <GiWeightLiftingUp />,
      popular: false,
      commitment: 'No contract'
    },
    {
      id: 'premium',
      name: 'Premium',
      tagline: 'Most popular choice',
      price: {
        monthly: 49,
        yearly: 490,
        yearlyDiscount: 'Save $98'
      },
      description: 'Our most popular plan with full access and group classes',
      features: [
        { name: '24/7 Gym Access', included: true, icon: <FaClock /> },
        { name: 'Locker Room Access', included: true, icon: <FaUsers /> },
        { name: '2 Fitness Consultations', included: true, icon: <FaHeartbeat /> },
        { name: 'Mobile App Access', included: true, icon: <FaCalendarCheck /> },
        { name: 'Premium Equipment', included: true, icon: <FaDumbbell /> },
        { name: 'All Group Classes', included: true, icon: <FaRunning /> },
        { name: '2 PT Sessions/month', included: true, icon: <GiStrong /> },
        { name: 'Nutrition Guide', included: true, icon: <FaHeartbeat /> },
        { name: 'Towel Service', included: true, icon: <FaUsers /> },
        { name: 'Sauna Access', included: false }
      ],
      color: 'red',
      icon: <FaCrown />,
      popular: true,
      commitment: '3-month commitment'
    },
    {
      id: 'elite',
      name: 'Elite',
      tagline: 'Ultimate experience',
      price: {
        monthly: 79,
        yearly: 790,
        yearlyDiscount: 'Save $158'
      },
      description: 'Complete premium experience with unlimited personal training',
      features: [
        { name: '24/7 Gym Access', included: true, icon: <FaClock /> },
        { name: 'Premium Locker Room', included: true, icon: <FaUsers /> },
        { name: 'Unlimited Consultations', included: true, icon: <FaHeartbeat /> },
        { name: 'Mobile App Access', included: true, icon: <FaCalendarCheck /> },
        { name: 'Elite Equipment', included: true, icon: <FaDumbbell /> },
        { name: 'All Group Classes', included: true, icon: <FaRunning /> },
        { name: 'Unlimited PT Sessions', included: true, icon: <GiStrong /> },
        { name: 'Advanced Nutrition Guide', included: true, icon: <FaHeartbeat /> },
        { name: 'Premium Towel Service', included: true, icon: <FaUsers /> },
        { name: 'Sauna & Steam Room', included: true, icon: <FaSpa /> },
        { name: 'Recovery Zone Access', included: true, icon: <FaSwimmer /> },
        { name: '2 Guest Passes/month', included: true, icon: <FaUserFriends /> },
        { name: 'Priority Booking', included: true, icon: <FaCalendarCheck /> }
      ],
      color: 'purple',
      icon: <FaRocket />,
      popular: false,
      commitment: '6-month commitment'
    }
  ];

  // Add-on options
  const addons = [
    {
      id: 'pt-sessions',
      name: 'Personal Training Sessions',
      price: 45,
      unit: 'per session',
      description: 'One-on-one training with expert coaches',
      icon: <GiStrong />
    },
    {
      id: 'nutrition-coaching',
      name: 'Nutrition Coaching',
      price: 60,
      unit: 'per month',
      description: 'Personalized meal plans and guidance',
      icon: <FaHeartbeat />
    },
    {
      id: 'guest-pass',
      name: 'Guest Passes (4-pack)',
      price: 40,
      unit: 'one-time',
      description: 'Bring friends to train with you',
      icon: <FaUserFriends />
    },
    {
      id: 'boxing-classes',
      name: 'Boxing Classes',
      price: 35,
      unit: 'per month',
      description: 'Specialized boxing and martial arts training',
      icon: <GiBoxingGlove />
    },
    {
      id: 'meditation',
      name: 'Meditation Sessions',
      price: 25,
      unit: 'per month',
      description: 'Guided meditation and mindfulness classes',
      icon: <GiMeditation />
    }
  ];

  // Membership benefits
  const benefits = [
    {
      icon: <FaShieldAlt />,
      title: 'Risk-Free Trial',
      description: '7-day money-back guarantee on all plans'
    },
    {
      icon: <FaCreditCard />,
      title: 'Flexible Payment',
      description: 'Pay monthly or yearly with no hidden fees'
    },
    {
      icon: <FaClock />,
      title: 'Freeze Membership',
      description: 'Pause your membership up to 3 months/year'
    },
    {
      icon: <FaUsers />,
      title: 'Family Discounts',
      description: 'Special rates for family memberships'
    }
  ];

  // FAQ data
  const faqs = [
    {
      question: 'Can I cancel my membership anytime?',
      answer: 'Yes, you can cancel your membership at any time. For monthly plans, cancellation takes effect at the end of your billing cycle. Yearly plans have a prorated refund policy.'
    },
    {
      question: 'Is there a joining fee?',
      answer: 'No, we don\'t charge any joining fees! The price you see is what you pay. Some promotional offers may require a small initiation fee.'
    },
    {
      question: 'Can I try before I buy?',
      answer: 'Absolutely! We offer a 7-day free trial for all new members. You\'ll get full access to our facilities and classes during this period.'
    },
    {
      question: 'Do you offer student or military discounts?',
      answer: 'Yes! We offer 15% off for students and military personnel with valid ID. Contact us for more details.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, Apple Pay, Google Pay, and PayPal. You can also pay annually via bank transfer.'
    }
  ];

  // Handle color classes dynamically
  const getColorClasses = (color, type = 'bg') => {
    const colorMap = {
      gray: { bg: 'bg-gray-100', text: 'text-gray-700', hover: 'hover:bg-gray-200' },
      red: { bg: 'bg-red-100', text: 'text-red-500', hover: 'hover:bg-red-200' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-500', hover: 'hover:bg-purple-200' },
      blue: { bg: 'bg-blue-100', text: 'text-blue-500', hover: 'hover:bg-blue-200' },
      green: { bg: 'bg-green-100', text: 'text-green-500', hover: 'hover:bg-green-200' }
    };
    return colorMap[color]?.[type] || '';
  };

  return (
    <main className="min-h-screen bg-white pt-20">
      {/* Page Header */}
      <section className="relative h-[400px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Membership"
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
              className="max-w-3xl"
            >
              <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
                Join the Family
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
                Membership <span className="text-red-500">Plans</span>
              </h1>
              <p className="text-gray-300 text-lg md:text-xl">
                Choose the perfect plan for your fitness journey. Flexible options, 
                no hidden fees, and all the amenities you need.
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
              <span className="text-white">Membership</span>
            </div>
          </div>
        </div>
      </section>

      {/* Billing Toggle */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center bg-gray-100 p-1 rounded-2xl">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-red-500 text-white shadow-lg shadow-red-500/25'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-8 py-3 rounded-xl font-semibold transition-all relative ${
                  billingCycle === 'yearly'
                    ? 'bg-red-500 text-white shadow-lg shadow-red-500/25'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Yearly
                <span className="absolute -top-3 -right-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              {billingCycle === 'yearly' ? 'Save up to $158 with annual billing' : 'Flexible monthly payments'}
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className={`relative bg-white rounded-2xl shadow-xl overflow-hidden ${
                  plan.popular ? 'ring-2 ring-red-500 shadow-2xl scale-105 z-10' : ''
                }`}
              >
                {plan.popular && (
                  <>
                    <div className="absolute top-0 right-0 bg-red-500 text-white px-12 py-1 rotate-45 translate-x-8 translate-y-4 text-xs font-semibold">
                      POPULAR
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                        <FaStar /> Best Value
                      </span>
                    </div>
                  </>
                )}

                {/* Card Header */}
                <div className={`p-8 bg-gradient-to-br from-${plan.color}-50 to-white`}>
                  <div className={`w-16 h-16 ${getColorClasses(plan.color, 'bg')} rounded-xl flex items-center justify-center mb-4 ${getColorClasses(plan.color, 'text')} text-3xl`}>
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.tagline}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold">${plan.price[billingCycle]}</span>
                    <span className="text-gray-500">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                  </div>
                  {billingCycle === 'yearly' && (
                    <p className="text-green-500 text-sm mt-2 font-semibold">
                      {plan.price.yearlyDiscount}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 mt-2">{plan.commitment}</p>
                </div>

                {/* Features List */}
                <div className="p-8">
                  <p className="text-sm text-gray-600 mb-4">{plan.description}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        {feature.included ? (
                          <FaCheckCircle className={`${getColorClasses(plan.color, 'text')} mt-1 flex-shrink-0`} />
                        ) : (
                          <span className="w-5 h-5 rounded-full border-2 border-gray-300 mt-1 flex-shrink-0" />
                        )}
                        <span className={`text-sm ${feature.included ? 'text-gray-700' : 'text-gray-400'}`}>
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`w-full py-4 rounded-xl font-semibold transition-all ${
                      plan.popular
                        ? 'bg-red-500 text-white hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/25'
                        : `bg-gray-100 text-gray-700 hover:bg-gray-200`
                    }`}
                  >
                    Choose {plan.name}
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
              Enhance Your Experience
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              Premium <span className="text-red-500">Add-ons</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Customize your membership with these optional upgrades
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {addons.map((addon, index) => (
              <motion.div
                key={addon.id}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-red-500 text-xl group-hover:scale-110 transition">
                    {addon.icon}
                  </div>
                  <span className="text-2xl font-bold text-red-500">${addon.price}</span>
                </div>
                <h3 className="text-lg font-bold mb-2">{addon.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{addon.unit}</p>
                <p className="text-gray-600 text-sm">{addon.description}</p>
                <button className="mt-4 text-red-500 font-semibold text-sm hover:gap-2 transition-all flex items-center gap-1">
                  Learn More <FaArrowRight />
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="w-full bg-gray-50 p-4 rounded-xl flex items-center justify-between hover:bg-gray-100 transition mb-8"
          >
            <span className="font-bold text-lg">Compare All Features</span>
            <svg
              className={`w-5 h-5 transition-transform ${showComparison ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showComparison && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-x-auto"
            >
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="py-4 px-6 text-left">Features</th>
                    {plans.map(plan => (
                      <th key={plan.id} className="py-4 px-6 text-center">
                        <span className={`${getColorClasses(plan.color, 'text')} font-bold`}>{plan.name}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    '24/7 Gym Access',
                    'Group Classes',
                    'Personal Training',
                    'Nutrition Guide',
                    'Sauna Access',
                    'Towel Service',
                    'Guest Passes',
                    'Recovery Zone'
                  ].map((feature, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-3 px-6 font-medium">{feature}</td>
                      {plans.map(plan => {
                        const planFeature = plan.features.find(f => f.name.includes(feature));
                        return (
                          <td key={plan.id} className="py-3 px-6 text-center">
                            {planFeature?.included ? (
                              <FaCheckCircle className={`inline-block ${getColorClasses(plan.color, 'text')}`} />
                            ) : (
                              <span className="text-gray-300">—</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose <span className="text-red-500">Fitness Hub</span>
            </h2>
            <p className="text-gray-600 text-lg">
              More than just a gym membership - it's an investment in your health
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white p-6 rounded-xl text-center hover:shadow-lg transition"
              >
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500 text-2xl">
                  {benefit.icon}
                </div>
                <h3 className="font-bold mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Secure & Flexible Payment</h3>
                <p className="text-gray-600 mb-6">
                  We use industry-standard encryption to keep your information safe. 
                  Choose from multiple payment options.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="bg-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm">
                    <FaRegCreditCard className="text-red-500" />
                    <span className="text-sm">Credit Card</span>
                  </div>
                  <div className="bg-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm">
                    <FaApplePay className="text-red-500" />
                    <span className="text-sm">Apple Pay</span>
                  </div>
                  <div className="bg-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm">
                    <FaGooglePay className="text-red-500" />
                    <span className="text-sm">Google Pay</span>
                  </div>
                  <div className="bg-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm">
                    <FaQrcode className="text-red-500" />
                    <span className="text-sm">QR Code</span>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-2 text-sm text-gray-500">
                  <FaLock className="text-green-500" />
                  <span>256-bit SSL encryption</span>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                  <div className="text-center mb-4">
                    <span className="text-xs text-gray-500">Trusted by</span>
                    <div className="text-2xl font-bold text-red-500">5000+</div>
                    <div className="text-sm">members worldwide</div>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-400 justify-center">
                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                    <span className="text-gray-600 text-sm ml-2">4.9/5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Frequently Asked <span className="text-red-500">Questions</span>
            </h2>
            <p className="text-gray-600">
              Everything you need to know about our memberships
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
                <details className="group">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                    <span className="font-semibold text-gray-800">{faq.question}</span>
                    <span className="text-red-500 group-open:rotate-180 transition-transform">
                      ▼
                    </span>
                  </summary>
                  <div className="px-6 pb-6">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                </details>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-16 bg-gradient-to-r from-red-500 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-white">
              <div className="flex items-center gap-2 mb-4">
                <FaGift className="text-3xl" />
                <span className="font-semibold uppercase tracking-wider">Limited Time</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Special New Year Offer
              </h2>
              <p className="text-white/90 text-lg mb-6">
                Join now and get 30% off your first 3 months + free personal training session!
              </p>
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold">30%</div>
                  <div className="text-xs">OFF</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold">1</div>
                  <div className="text-xs">Free PT</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold">7</div>
                  <div className="text-xs">Days Trial</div>
                </div>
              </div>
              <Link
                href="/signup"
                className="inline-block bg-white text-red-500 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition hover:scale-105"
              >
                Claim Offer <FaArrowRight className="inline ml-2" />
              </Link>
            </div>
            <div className="relative h-64 md:h-80">
              <Image
                src="https://images.unsplash.com/photo-1550345332-09e3ac987658?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Special offer"
                fill
                className="object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Join Fitness Hub today and take the first step toward a healthier, stronger you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-red-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-600 transition hover:scale-105"
              >
                Get Started Now
              </Link>
              <Link
                href="/contact"
                className="border-2 border-red-500 text-red-500 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-50 transition"
              >
                Contact Sales
              </Link>
            </div>
            <p className="text-sm text-gray-500 mt-6">
              No credit card required for trial • Cancel anytime
            </p>
          </motion.div>
        </div>
      </section>

      {/* Plan Selection Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-md w-full p-8"
          >
            <h3 className="text-2xl font-bold mb-4">Confirm Your Plan</h3>
            <p className="text-gray-600 mb-6">
              You've selected the {plans.find(p => p.id === selectedPlan)?.name} plan with {billingCycle} billing.
            </p>
            
            {/* Plan Summary */}
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Plan:</span>
                <span className="font-bold">{plans.find(p => p.id === selectedPlan)?.name}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Billing:</span>
                <span className="font-bold capitalize">{billingCycle}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span className="text-red-500">
                  ${plans.find(p => p.id === selectedPlan)?.price[billingCycle]}/{billingCycle === 'monthly' ? 'mo' : 'yr'}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSelectedPlan(null)}
                className="flex-1 border-2 border-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <Link
                href="/checkout"
                className="flex-1 bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition text-center"
              >
                Proceed
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
}