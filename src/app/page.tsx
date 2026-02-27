/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Particle {
  width: number;
  height: number;
  top: number;
  left: number;
  duration: number;
}

export default function LandingPage() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = Array.from({ length: 50 }).map(() => ({
        width: Math.random() * 3,
        height: Math.random() * 3,
        top: Math.random() * 100,
        left: Math.random() * 100,
        duration: 3 + Math.random() * 5
      }));
      setParticles(newParticles);
    };
    generateParticles();
  }, []);

  return (
    <div className="min-h-screen bg-cosmic-bg text-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">

      {/* Background star particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p: Particle, i: number) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-30"
            style={{
              width: p.width + 'px',
              height: p.height + 'px',
              top: p.top + '%',
              left: p.left + '%',
              animation: `float ${p.duration}s linear infinite`
            }}
          />
        ))}
      </div>

      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cosmic-glow/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cosmic-purple/30 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 text-center max-w-4xl w-full"
      >
        <div className="relative inline-block mb-8">
          <div className="absolute inset-0 bg-cosmic-purple blur-md opacity-50 rounded-full"></div>
          <img
            src="/fotosAlceufundopainting.jpg"
            alt="Alceu Passos"
            className="relative w-40 h-40 md:w-56 md:h-56 rounded-full border-2 border-cosmic-purple object-cover shadow-2xl mx-auto"
          />
        </div>

        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-4 tracking-tight"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          ALCEU PASSOS
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-300 mb-12 font-light max-w-2xl mx-auto"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Executive Operations • AI Strategy • Hospitality
        </motion.p>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-center mt-12 w-full max-w-2xl mx-auto">

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="w-full md:w-1/2"
          >
            <Link href="/pt" className="block relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cosmic-purple to-[#C5A065] rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-500"></div>
              <div className="relative flex flex-col items-center justify-center bg-gray-900 border border-gray-800 p-8 rounded-xl h-full backdrop-blur-sm">
                <span className="text-3xl mb-3">🇧🇷</span>
                <span className="font-bold text-xl mb-1 text-white">Currículo em Português</span>
                <span className="text-sm text-gray-400">Dark Layout (Premium)</span>
              </div>
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="w-full md:w-1/2"
          >
            <Link href="/en" className="block relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#d35400] to-[#f4ecd8] rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-500"></div>
              <div className="relative flex flex-col items-center justify-center bg-[#f4ecd8] border border-[#d35400] p-8 rounded-xl h-full backdrop-blur-sm shadow-xl">
                <span className="text-3xl mb-3">🇺🇸</span>
                <span className="font-bold text-xl mb-1 text-[#3b2f2f]">English Resume</span>
                <span className="text-sm text-[#8e7f70] font-serif italic">Retro Layout (Vintage)</span>
              </div>
            </Link>
          </motion.div>

        </div>
      </motion.div>

      {/* Bottom cosmic signature */}
      <motion.div
        className="absolute bottom-6 text-gray-500 text-sm tracking-widest uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        Select Your Experience
      </motion.div>
    </div>
  );
}
