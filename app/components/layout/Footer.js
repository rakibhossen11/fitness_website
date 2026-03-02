"use client"
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Add your newsletter subscription logic here
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  // Quick links
  const quickLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Our Classes', href: '/classes' },
    { name: 'Trainers', href: '/trainers' },
    { name: 'Membership', href: '/membership' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  // Classes links
  const classLinks = [
    { name: 'HIIT Training', href: '/classes/hiit' },
    { name: 'Yoga Flow', href: '/classes/yoga' },
    { name: 'Strength Training', href: '/classes/strength' },
    { name: 'Cardio Blast', href: '/classes/cardio' },
    { name: 'Spinning', href: '/classes/spinning' },
    { name: 'Meditation', href: '/classes/meditation' },
  ];

  // Support links
  const supportLinks = [
    { name: 'FAQ', href: '/faq' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Careers', href: '/careers' },
    { name: 'Sitemap', href: '/sitemap' },
  ];

  // Social media links
  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://facebook.com',
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com',
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z" />
        </svg>
      ),
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com',
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.44 4.83c-.8.37-1.5.38-2.22.02.93-.56.98-.96 1.32-2.02-.88.52-1.86.9-2.9 1.1-.82-.88-2-1.43-3.3-1.43-2.5 0-4.55 2.05-4.55 4.55 0 .36.03.7.1 1.04-3.8-.2-7.17-2-9.42-4.77-.4.67-.6 1.45-.6 2.3 0 1.56.8 2.95 2 3.77-.74-.03-1.44-.23-2.05-.57v.06c0 2.2 1.56 4.03 3.64 4.44-.38.1-.8.16-1.22.16-.3 0-.6-.03-.88-.08.6 1.9 2.35 3.28 4.42 3.32-1.62 1.27-3.66 2.02-5.88 2.02-.38 0-.76-.02-1.13-.07 2.1 1.34 4.6 2.13 7.3 2.13 8.75 0 13.53-7.25 13.53-13.53 0-.2 0-.4-.02-.6.92-.68 1.72-1.5 2.35-2.45z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: 'https://youtube.com',
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.5 6.2c-.3-1.1-1.1-2-2.2-2.3-2-.5-10-.5-10-.5s-8 0-10 .5c-1.1.3-1.9 1.2-2.2 2.3-.5 2-.5 6-.5 6s0 4 .5 6c.3 1.1 1.1 2 2.2 2.3 2 .5 10 .5 10 .5s8 0 10-.5c1.1-.3 1.9-1.2 2.2-2.3.5-2 .5-6 .5-6s0-4-.5-6zM9.5 15.5v-7l6 3.5-6 3.5z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com',
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.32-.02-3.02-1.84-3.02-1.84 0-2.12 1.44-2.12 2.93v5.66H9.37V9h3.42v1.56h.05c.48-.9 1.64-1.84 3.37-1.84 3.6 0 4.26 2.37 4.26 5.45v6.28zM5.34 7.43c-1.14 0-2.06-.92-2.06-2.06 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.92 2.06 2.06 0 1.14-.92 2.06-2.06 2.06zM7.1 20.45H3.58V9H7.1v11.45zM22.23 0H1.77C.79 0 0 .78 0 1.77v20.46c0 .98.79 1.77 1.77 1.77h20.46c.98 0 1.77-.79 1.77-1.77V1.77c0-.98-.79-1.77-1.77-1.77z" />
        </svg>
      ),
    },
  ];

  // App store links
  const appLinks = [
    {
      name: 'App Store',
      href: '#',
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
      ),
    },
    {
      name: 'Google Play',
      href: '#',
      icon: (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3.61 1.22C3.24 1.46 3 1.91 3 2.41v19.18c0 .5.24.95.61 1.19L14.76 12 3.61 1.22zm18.42 10.25l-3.98-6.26c-.36-.57-1.19-.57-1.55 0L11.8 12l4.7 6.79c.36.57 1.19.57 1.55 0l3.98-6.26c.24-.39.24-.86 0-1.24zM5.16 20.9L14.76 12 5.16 3.1 9.92 12l-4.76 8.9z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative bg-gray-900 text-gray-300">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-red-400 to-red-500" />

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-red-500">
                <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white">
                  FH
                </div>
              </div>
              <span className="text-2xl font-bold text-white">
                Fitness<span className="text-red-500">Hub</span>
              </span>
            </Link>

            <p className="mt-6 text-gray-400 leading-relaxed">
              Transform your life with Fitness Hub. State-of-the-art equipment, 
              expert trainers, and a supportive community to help you achieve 
              your fitness goals.
            </p>

            {/* Social Links */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                Follow Us
              </h4>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-400 transition-all hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-500/25"
                    aria-label={`Follow us on ${social.name}`}
                  >
                    {social.icon}
                  </Link>
                ))}
              </div>
            </div>

            {/* App Store Links */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                Download App
              </h4>
              <div className="flex flex-wrap gap-3">
                {appLinks.map((app) => (
                  <Link
                    key={app.name}
                    href={app.href}
                    className="flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-2 transition-all hover:bg-gray-700"
                  >
                    {app.icon}
                    <div>
                      <div className="text-xs text-gray-400">Download on</div>
                      <div className="text-sm font-semibold text-white">{app.name}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 transition-colors hover:text-red-500"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Classes */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Popular Classes
            </h4>
            <ul className="space-y-3">
              {classLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 transition-colors hover:text-red-500"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Newsletter */}
          <div className="lg:col-span-4">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {/* Support Links */}
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                  Support
                </h4>
                <ul className="space-y-3">
                  {supportLinks.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-gray-400 transition-colors hover:text-red-500"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                  Contact Us
                </h4>
                <ul className="space-y-3 text-gray-400">
                  <li className="flex items-start gap-3">
                    <svg className="h-5 w-5 flex-shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>123 Fitness Street, NY 10001</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="h-5 w-5 flex-shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>+1 (555) 123-4567</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="h-5 w-5 flex-shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>info@fitnesshub.com</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="h-5 w-5 flex-shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Open 24/7 - 365 days</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                Newsletter
              </h4>
              <p className="text-sm text-gray-400 mb-4">
                Subscribe to get fitness tips and exclusive offers
              </p>
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-lg bg-gray-800 px-4 py-3 pr-24 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-red-600"
                >
                  Subscribe
                </button>
              </form>
              
              {/* Success message */}
              {isSubscribed && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-3 text-sm text-green-400"
                >
                  ✓ Thanks for subscribing!
                </motion.div>
              )}

              <p className="mt-3 text-xs text-gray-500">
                By subscribing, you agree to our Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            {/* Copyright */}
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} Fitness Hub. All rights reserved.
            </p>

            {/* Payment Methods */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-400">We accept:</span>
              <div className="flex gap-2">
                <div className="h-6 w-10 rounded bg-gray-800 flex items-center justify-center text-xs text-gray-400">Visa</div>
                <div className="h-6 w-10 rounded bg-gray-800 flex items-center justify-center text-xs text-gray-400">MC</div>
                <div className="h-6 w-10 rounded bg-gray-800 flex items-center justify-center text-xs text-gray-400">Amex</div>
                <div className="h-6 w-10 rounded bg-gray-800 flex items-center justify-center text-xs text-gray-400">PayPal</div>
              </div>
            </div>

            {/* Legal Links */}
            <div className="flex gap-4">
              <Link href="/privacy" className="text-xs text-gray-400 hover:text-red-500">
                Privacy
              </Link>
              <Link href="/terms" className="text-xs text-gray-400 hover:text-red-500">
                Terms
              </Link>
              <Link href="/cookies" className="text-xs text-gray-400 hover:text-red-500">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-red-500 text-white shadow-lg transition-all hover:bg-red-600 hover:shadow-xl hover:shadow-red-500/25 lg:bottom-8 lg:right-8"
        aria-label="Back to top"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>
    </footer>
  );
}