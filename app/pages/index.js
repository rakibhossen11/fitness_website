import { motion } from 'framer-motion';
import HeroSection from '../components/home/HeroSection';
import FeaturesSection from '../components/home/FeaturesSection';
import ClassSchedule from '../components/home/ClassSchedule';
import TrainerSpotlight from '../components/home/TrainerSpotlight';
import Testimonials from '../components/home/Testimonials';
import MembershipCTA from '../components/home/MembershipCTA';
import Gallery from '../components/home/Gallery';
import Newsletter from '../components/home/Newsletter';

export default function Home() {
  return (
    <div className="home-page">
      <HeroSection />
      <FeaturesSection />
      <ClassSchedule />
      <TrainerSpotlight />
      <Testimonials />
      <Gallery />
      <MembershipCTA />
      <Newsletter />
    </div>
  );
}