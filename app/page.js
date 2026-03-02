"use client"
import { useState, useEffect } from 'react';
import HeroSection from './components/home/HeroSection';
import HomePage from './components/layout/Home'


export default function Home() {

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <HomePage />
    </div>
  );
}