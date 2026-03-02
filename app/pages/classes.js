import { useState } from 'react';
import { motion } from 'framer-motion';
import ClassCard from '../components/classes/ClassCard';
import ClassFilter from '../components/classes/ClassFilter';
import BookingModal from '../components/classes/BookingModal';

const classes = [
  {
    id: 1,
    name: 'HIIT',
    description: 'High-intensity interval training for maximum calorie burn',
    duration: '45 min',
    intensity: 'High',
    schedule: ['Mon 7am', 'Wed 8am', 'Fri 6pm'],
    trainer: 'John Smith',
    image: '/images/classes/hiit.jpg',
    capacity: 20,
  },
  {
    id: 2,
    name: 'Yoga Flow',
    description: 'Improve flexibility and find inner peace',
    duration: '60 min',
    intensity: 'Low',
    schedule: ['Tue 9am', 'Thu 7pm', 'Sat 10am'],
    trainer: 'Sarah Johnson',
    image: '/images/classes/yoga.jpg',
    capacity: 15,
  },
  {
    id: 3,
    name: 'Strength Training',
    description: 'Build muscle and increase strength',
    duration: '50 min',
    intensity: 'High',
    schedule: ['Mon 5pm', 'Wed 7am', 'Fri 4pm'],
    trainer: 'Mike Wilson',
    image: '/images/classes/strength.jpg',
    capacity: 12,
  },
  {
    id: 4,
    name: 'Spinning',
    description: 'High-energy indoor cycling workout',
    duration: '45 min',
    intensity: 'High',
    schedule: ['Tue 6am', 'Thu 8am', 'Sat 9am'],
    trainer: 'Lisa Brown',
    image: '/images/classes/spinning.jpg',
    capacity: 20,
  },
  {
    id: 5,
    name: 'Pilates',
    description: 'Core strength and body conditioning',
    duration: '55 min',
    intensity: 'Medium',
    schedule: ['Mon 10am', 'Wed 6pm', 'Fri 9am'],
    trainer: 'Emma Davis',
    image: '/images/classes/pilates.jpg',
    capacity: 12,
  },
  {
    id: 6,
    name: 'Boxing',
    description: 'Full-body workout with boxing techniques',
    duration: '60 min',
    intensity: 'High',
    schedule: ['Tue 5pm', 'Thu 7am', 'Sat 11am'],
    trainer: 'Tom Harris',
    image: '/images/classes/boxing.jpg',
    capacity: 10,
  },
];

export default function Classes() {
  const [filter, setFilter] = useState('all');
  const [selectedClass, setSelectedClass] = useState(null);
  const [showBooking, setShowBooking] = useState(false);

  const filteredClasses = filter === 'all' 
    ? classes 
    : classes.filter(c => c.intensity.toLowerCase() === filter);

  return (
    <div className="classes-page">
      <div className="page-header">
        <h1>Our Classes</h1>
        <p>Choose from our wide variety of fitness classes</p>
      </div>

      <ClassFilter currentFilter={filter} onFilterChange={setFilter} />

      <div className="classes-grid">
        {filteredClasses.map((cls, index) => (
          <ClassCard
            key={cls.id}
            class={cls}
            index={index}
            onBook={() => {
              setSelectedClass(cls);
              setShowBooking(true);
            }}
          />
        ))}
      </div>

      {showBooking && (
        <BookingModal
          class={selectedClass}
          onClose={() => setShowBooking(false)}
        />
      )}
    </div>
  );
}