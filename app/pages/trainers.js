import { useState } from 'react';
import Image from 'next/image';
import { FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';
import TrainerModal from '../components/trainers/TrainerModal';

const trainers = [
  {
    id: 1,
    name: 'John Smith',
    specialty: 'HIIT & Strength',
    experience: '8 years',
    bio: 'Certified personal trainer specializing in high-intensity workouts',
    image: '/images/trainers/john.jpg',
    certifications: ['NASM CPT', 'CrossFit L1'],
    achievements: ['Regional CrossFit Competitor', 'Former D1 Athlete'],
    social: {
      instagram: '#',
      facebook: '#',
      twitter: '#',
    },
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    specialty: 'Yoga & Pilates',
    experience: '6 years',
    bio: 'Experienced yoga instructor focused on mindfulness and flexibility',
    image: '/images/trainers/sarah.jpg',
    certifications: ['RYT 500', 'Pilates Certified'],
    achievements: ['Yoga Retreat Leader', 'Holistic Health Coach'],
    social: {
      instagram: '#',
      facebook: '#',
      twitter: '#',
    },
  },
  // Add more trainers...
];

export default function Trainers() {
  const [selectedTrainer, setSelectedTrainer] = useState(null);

  return (
    <div className="trainers-page">
      <div className="page-header">
        <h1>Meet Our Trainers</h1>
        <p>Expert professionals dedicated to your success</p>
      </div>

      <div className="trainers-grid">
        {trainers.map((trainer) => (
          <motion.div
            key={trainer.id}
            className="trainer-card"
            whileHover={{ y: -10 }}
            onClick={() => setSelectedTrainer(trainer)}
          >
            <div className="trainer-image">
              <Image
                src={trainer.image}
                alt={trainer.name}
                width={300}
                height={400}
              />
            </div>
            <div className="trainer-info">
              <h3>{trainer.name}</h3>
              <p className="specialty">{trainer.specialty}</p>
              <div className="trainer-social">
                <a href={trainer.social.instagram}><FaInstagram /></a>
                <a href={trainer.social.facebook}><FaFacebook /></a>
                <a href={trainer.social.twitter}><FaTwitter /></a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {selectedTrainer && (
        <TrainerModal
          trainer={selectedTrainer}
          onClose={() => setSelectedTrainer(null)}
        />
      )}
    </div>
  );
}