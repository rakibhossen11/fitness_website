import { useState } from 'react';
import { motion } from 'framer-motion';
import MembershipCard from '../components/membership/MembershipCard';
import MembershipComparison from '../components/membership/MembershipComparison';
import FAQ from '../components/membership/FAQ';

const plans = [
  {
    id: 1,
    name: 'Basic',
    price: 29,
    duration: 'month',
    features: [
      'Access to gym floor',
      'Locker room access',
      'Free wifi',
      '1 fitness consultation',
      'Mobile app access',
    ],
    popular: false,
  },
  {
    id: 2,
    name: 'Premium',
    price: 49,
    duration: 'month',
    features: [
      'Everything in Basic',
      'All group classes',
      'Personal trainer (2x/month)',
      'Nutrition guide',
      'Towel service',
      'Guest passes (2/month)',
    ],
    popular: true,
  },
  {
    id: 3,
    name: 'Elite',
    price: 79,
    duration: 'month',
    features: [
      'Everything in Premium',
      'Unlimited personal training',
      'Sauna & steam room',
      'Massage therapy (1x/month)',
      'Priority class booking',
      'Meal prep guide',
      'Recovery zone access',
    ],
    popular: false,
  },
];

export default function Membership() {
  const [billingCycle, setBillingCycle] = useState('month');

  return (
    <div className="membership-page">
      <div className="page-header">
        <h1>Membership Plans</h1>
        <p>Choose the perfect plan for your fitness journey</p>
      </div>

      <div className="billing-toggle">
        <button
          className={billingCycle === 'month' ? 'active' : ''}
          onClick={() => setBillingCycle('month')}
        >
          Monthly
        </button>
        <button
          className={billingCycle === 'year' ? 'active' : ''}
          onClick={() => setBillingCycle('year')}
        >
          Yearly (Save 20%)
        </button>
      </div>

      <div className="plans-container">
        {plans.map((plan, index) => (
          <MembershipCard
            key={plan.id}
            plan={plan}
            billingCycle={billingCycle}
            index={index}
          />
        ))}
      </div>

      <MembershipComparison />
      <FAQ />
    </div>
  );
}