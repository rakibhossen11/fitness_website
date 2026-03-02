"use client"
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Background images for fallback
  const backgroundImage = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80";

  // Animation variants for better performance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gray-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt="Fitness Hub gym interior with professional equipment"
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={90}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-gray-900/40" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Video Background (Optional - uncomment if you have a video) */}
      {/* <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={() => setIsVideoLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            isVideoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src="/videos/gym-background.mp4" type="video/mp4" />
        </video>
      </div> */}

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-start justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-3xl"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-6 inline-flex items-center rounded-full bg-red-500/10 px-4 py-2 backdrop-blur-sm"
          >
            <span className="text-sm font-semibold text-red-500">
              🔥 Welcome to Fitness Hub
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            TRANSFORM YOUR{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-red-500">BODY</span>
              <span className="absolute bottom-2 left-0 h-3 w-full bg-red-500/20 blur-sm" />
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mb-8 text-lg text-gray-300 sm:text-xl md:text-2xl"
          >
            Join Fitness Hub today and start your journey to a{' '}
            <span className="font-semibold text-white">
              healthier, stronger you
            </span>
            . Expert trainers, modern equipment, and a supportive community await.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/membership"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-red-500 px-8 py-4 font-semibold text-white transition-all hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-900"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <svg
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
            </Link>

            <Link
              href="/classes"
              className="inline-flex items-center justify-center rounded-lg border-2 border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900"
            >
              View Classes
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={itemVariants}
            className="mt-12 flex items-center gap-6"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-10 w-10 rounded-full border-2 border-gray-900 bg-gradient-to-br from-gray-400 to-gray-600"
                />
              ))}
            </div>
            <div className="text-sm text-gray-400">
              <span className="font-semibold text-white">2,000+</span> members
              joined this month
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/10 bg-gray-900/80 backdrop-blur-md"
      >
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {/* Stat 1 */}
            <motion.div
              variants={statVariants}
              className="flex flex-col items-center text-center sm:items-start sm:text-left"
            >
              <h3 className="mb-2 text-3xl font-bold text-white sm:text-4xl">
                500+
              </h3>
              <p className="text-sm text-gray-400 sm:text-base">Happy Members</p>
              <div className="mt-2 h-1 w-12 bg-red-500" />
            </motion.div>

            {/* Stat 2 */}
            <motion.div
              variants={statVariants}
              className="flex flex-col items-center text-center sm:items-start sm:text-left"
            >
              <h3 className="mb-2 text-3xl font-bold text-white sm:text-4xl">
                15+
              </h3>
              <p className="text-sm text-gray-400 sm:text-base">Expert Trainers</p>
              <div className="mt-2 h-1 w-12 bg-red-500" />
            </motion.div>

            {/* Stat 3 */}
            <motion.div
              variants={statVariants}
              className="flex flex-col items-center text-center sm:items-start sm:text-left"
            >
              <h3 className="mb-2 text-3xl font-bold text-white sm:text-4xl">
                20+
              </h3>
              <p className="text-sm text-gray-400 sm:text-base">Classes Weekly</p>
              <div className="mt-2 h-1 w-12 bg-red-500" />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-32 left-1/2 z-10 hidden -translate-x-1/2 transform lg:block"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-gray-400">
            Scroll
          </span>
          <div className="h-10 w-6 rounded-full border-2 border-white/20 p-1">
            <div className="h-2 w-2 animate-bounce rounded-full bg-white" />
          </div>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute right-0 top-0 -z-10 h-96 w-96 translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 h-96 w-96 -translate-x-1/2 translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
    </section>
  );
}