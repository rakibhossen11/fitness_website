"use client"
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const pathname = usePathname();

  // Navigation items
  const navItems = [
    { name: 'Home', href: '/' },
    { 
      name: 'Classes', 
      href: '/classes',
      dropdown: [
        { name: 'HIIT Training', href: '/classes/hiit' },
        { name: 'Yoga Flow', href: '/classes/yoga' },
        { name: 'Strength Training', href: '/classes/strength' },
        { name: 'Cardio Blast', href: '/classes/cardio' },
        { name: 'Spinning', href: '/classes/spinning' },
      ]
    },
    { 
      name: 'Trainers', 
      href: '/trainers',
      dropdown: [
        { name: 'Our Team', href: '/trainers' },
        { name: 'Meet the Experts', href: '/trainers/experts' },
        { name: 'Become a Trainer', href: '/trainers/careers' },
      ]
    },
    { name: 'Membership', href: '/membership' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-container')) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-gray-900/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-gray-900/95 py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="relative z-10 flex items-center gap-2">
              <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-red-500">
                <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-white">
                  FH
                </div>
              </div>
              <span className="text-xl font-bold text-white">
                Fitness<span className="text-red-500">Hub</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <ul className="flex items-center space-x-1">
                {navItems.map((item) => (
                  <li key={item.name} className="relative dropdown-container">
                    {item.dropdown ? (
                      // Dropdown menu items
                      <div>
                        <button
                          onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                          className={`flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                            pathname === item.href
                              ? 'text-red-500'
                              : 'text-gray-300 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {item.name}
                          <svg
                            className={`h-4 w-4 transition-transform duration-200 ${
                              activeDropdown === item.name ? 'rotate-180' : ''
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </button>

                        <AnimatePresence>
                          {activeDropdown === item.name && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.2 }}
                              className="absolute left-0 mt-2 w-56 rounded-lg bg-gray-900 py-2 shadow-xl ring-1 ring-white/10"
                            >
                              {item.dropdown.map((dropdownItem) => (
                                <Link
                                  key={dropdownItem.name}
                                  href={dropdownItem.href}
                                  className="block px-4 py-2 text-sm text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
                                  onClick={() => setActiveDropdown(null)}
                                >
                                  {dropdownItem.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      // Regular menu items
                      <Link
                        href={item.href}
                        className={`block rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                          pathname === item.href
                            ? 'text-red-500'
                            : 'text-gray-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop Right Section */}
            <div className="hidden items-center gap-4 lg:flex">
              <Link
                href="/search"
                className="rounded-lg p-2 text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Search"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </Link>

              {/* <Link
                href="/login"
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                Log In
              </Link> */}

              <Link
                href="/membership"
                className="rounded-lg bg-red-500 px-6 py-2 text-sm font-medium text-white transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/25"
              >
                Contact Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative z-50 rounded-lg p-2 text-gray-300 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
              aria-label="Toggle menu"
            >
              <div className="relative h-6 w-6">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform duration-300 ${
                    isOpen ? 'translate-y-2 rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-2 h-0.5 w-6 bg-current transition-opacity duration-300 ${
                    isOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-4 h-0.5 w-6 bg-current transition-transform duration-300 ${
                    isOpen ? '-translate-y-2 -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
                onClick={() => setIsOpen(false)}
              />
              
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="fixed right-0 top-0 z-50 h-full w-full max-w-sm bg-gray-900 shadow-xl lg:hidden"
              >
                <div className="flex h-full flex-col overflow-y-auto">
                  {/* Mobile Menu Header */}
                  <div className="border-b border-white/10 p-6">
                    <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                      <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-red-500">
                        <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-white">
                          FH
                        </div>
                      </div>
                      <span className="text-xl font-bold text-white">
                        Fitness<span className="text-red-500">Hub</span>
                      </span>
                    </Link>
                  </div>

                  {/* Mobile Navigation Links */}
                  <div className="flex-1 p-6">
                    <ul className="space-y-2">
                      {navItems.map((item) => (
                        <li key={item.name}>
                          {item.dropdown ? (
                            // Mobile dropdown
                            <div>
                              <button
                                onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                                className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
                              >
                                <span>{item.name}</span>
                                <svg
                                  className={`h-4 w-4 transition-transform duration-200 ${
                                    activeDropdown === item.name ? 'rotate-180' : ''
                                  }`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                  />
                                </svg>
                              </button>
                              
                              <AnimatePresence>
                                {activeDropdown === item.name && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden pl-4"
                                  >
                                    {item.dropdown.map((dropdownItem) => (
                                      <Link
                                        key={dropdownItem.name}
                                        href={dropdownItem.href}
                                        className="block rounded-lg px-4 py-2 text-sm text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
                                        onClick={() => setIsOpen(false)}
                                      >
                                        {dropdownItem.name}
                                      </Link>
                                    ))}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ) : (
                            <Link
                              href={item.href}
                              className={`block rounded-lg px-4 py-3 transition-colors ${
                                pathname === item.href
                                  ? 'bg-red-500/10 text-red-500'
                                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
                              }`}
                              onClick={() => setIsOpen(false)}
                            >
                              {item.name}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>

                    {/* Mobile Menu Footer */}
                    <div className="mt-8 space-y-4">
                      <div className="flex items-center gap-2 rounded-lg bg-white/5 p-4">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-red-500 to-red-600" />
                        <div>
                          <p className="text-sm font-medium text-white">Free Trial</p>
                          <p className="text-xs text-gray-400">Start your journey today</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {/* <Link
                          href="/login"
                          className="rounded-lg border border-white/10 px-4 py-3 text-center text-sm font-medium text-gray-300 transition-colors hover:bg-white/10"
                          onClick={() => setIsOpen(false)}
                        >
                          Log In
                        </Link> */}
                        <Link
                          href="/membership"
                          className="rounded-lg bg-red-500 px-4 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-red-600"
                          onClick={() => setIsOpen(false)}
                        >
                          Contact Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>

      {/* Spacer to prevent content from hiding under fixed navbar */}
      <div className={`transition-all duration-300 ${isScrolled ? 'h-16' : 'h-20'}`} />
    </>
  );
}