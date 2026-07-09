/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChevronRight, Download, Database, BarChart2, PieChart, TrendingUp } from 'lucide-react';

interface HeroProps {
  onViewProjects: () => void;
  onOpenResume: () => void;
}

export default function Hero({ onViewProjects, onOpenResume }: HeroProps) {
  // Animation variants for standard staggered entry
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-bg-base grid-pattern"
    >
      {/* Background ambient lighting nodes */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        {/* Left Side: Content */}
        <motion.div
          id="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* High-quality status badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 shadow-sm"
          >
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            Available for Opportunities
          </motion.div>

          <motion.h1
            id="hero-headline"
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-6"
          >
            Hi, I'm <span className="text-primary relative inline-block">Aryan Yadav</span>.
          </motion.h1>

          <motion.p
            id="hero-subheading"
            variants={itemVariants}
            className="font-sans text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl mb-10"
          >
            Aspiring Data Analyst passionate about transforming raw data into meaningful business insights through <strong className="text-gray-900 font-semibold">SQL</strong>, <strong className="text-gray-900 font-semibold">Python</strong>, and <strong className="text-gray-900 font-semibold">Power BI</strong>.
          </motion.p>

          <motion.div
            id="hero-actions"
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <button
              id="hero-view-projects-btn"
              onClick={onViewProjects}
              className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/95 text-white font-sans text-sm font-semibold py-3.5 px-8 rounded-xl transition-all duration-200 cursor-pointer shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20 group"
            >
              View Projects
              <ChevronRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-download-resume-btn"
              onClick={onOpenResume}
              className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 font-sans text-sm font-semibold py-3.5 px-8 rounded-xl transition-all duration-200 cursor-pointer shadow-sm hover:border-gray-300"
            >
              <Download size={16} />
              Download Resume
            </button>
          </motion.div>

          {/* Core Skills Summary Ribbon */}
          <motion.div
            id="hero-ribbon"
            variants={itemVariants}
            className="mt-16 pt-8 border-t border-gray-200/60 w-full flex flex-wrap gap-8 items-center"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">Core Toolkit</span>
            <div className="flex flex-wrap gap-6 items-center">
              <div className="flex items-center gap-2 text-gray-600">
                <Database size={16} className="text-primary" />
                <span className="font-mono text-sm font-medium">SQL & Databases</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <TrendingUp size={16} className="text-accent" />
                <span className="font-mono text-sm font-medium">Python Analytics</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <BarChart2 size={16} className="text-emerald-500" />
                <span className="font-mono text-sm font-medium">Power BI & Excel</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Abstract Handcrafted Geometric Illustration */}
        <motion.div
          id="hero-illustration"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, type: 'spring', stiffness: 60 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          <div className="relative w-full max-w-[420px] aspect-square rounded-2xl bg-white border border-gray-200/80 p-8 shadow-sm flex items-center justify-center overflow-hidden">
            {/* Minimalist Grid Underlay */}
            <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />

            {/* Handcrafted Vector Art Elements representing Data Architecture */}
            <svg
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full relative z-10"
            >
              {/* Outer circular guide rings */}
              <circle cx="200" cy="200" r="160" stroke="#F1F5F9" strokeWidth="2" strokeDasharray="6 6" />
              <circle cx="200" cy="200" r="120" stroke="#E2E8F0" strokeWidth="1" />

              {/* Central Abstract Analytical Graph Area */}
              {/* Ground level axis */}
              <line x1="80" y1="280" x2="320" y2="280" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
              <line x1="80" y1="100" x2="80" y2="280" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />

              {/* Bar Chart bars with premium sleek color pairings */}
              <rect x="110" y="200" width="22" height="80" rx="4" fill="#93C5FD" opacity="0.8" />
              <rect x="150" y="150" width="22" height="130" rx="4" fill="#3B82F6" />
              <rect x="190" y="170" width="22" height="110" rx="4" fill="#2563EB" />
              <rect x="230" y="110" width="22" height="170" rx="4" fill="#1E40AF" />
              <rect x="270" y="220" width="22" height="60" rx="4" fill="#DBEAFE" />

              {/* Smooth trend curve slicing across the bars */}
              <path
                d="M 80 230 C 120 180, 160 120, 200 160 C 240 200, 280 80, 320 100"
                stroke="#2563EB"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                filter="drop-shadow(0px 4px 6px rgba(37, 99, 235, 0.15))"
              />

              {/* Data Node dots floating on intersections */}
              <circle cx="160" cy="150" r="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
              <circle cx="200" cy="160" r="6" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="3" />
              <circle cx="280" cy="110" r="6" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="3" />

              {/* Decorative Linear Floating UI elements (Notion/Linear inspired) */}
              {/* Mini DB Widget top-right */}
              <g transform="translate(260, 40)">
                <rect width="90" height="42" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
                <rect x="10" y="12" width="12" height="18" rx="2" fill="#E0F2FE" />
                <path d="M13 17H19M13 21H17" stroke="#0284C7" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="70" cy="21" r="5" fill="#3B82F6" />
              </g>

              {/* Mini KPI Widget bottom-left */}
              <g transform="translate(40, 290)">
                <rect width="110" height="46" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
                <text x="12" y="20" fill="#94A3B8" fontFamily="Inter" fontSize="9" fontWeight="600">ACCURACY</text>
                <text x="12" y="36" fill="#0F172A" fontFamily="Space Grotesk" fontSize="14" fontWeight="700">98.4%</text>
                <path d="M85 24L93 16M93 16H88M93 16V21" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              {/* Mini Circular Distribution Widget top-left */}
              <g transform="translate(40, 40)">
                <circle cx="25" cy="25" r="25" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
                {/* Visual donut diagram slices */}
                <path d="M25 5 A 20 20 0 0 1 45 25 L 25 25 Z" fill="#2563EB" />
                <path d="M45 25 A 20 20 0 1 1 25 5 L 25 25 Z" fill="#E2E8F0" />
                <circle cx="25" cy="25" r="12" fill="#FFFFFF" />
              </g>

              {/* Secondary glowing nodes */}
              <circle cx="310" cy="210" r="4" fill="#3B82F6" opacity="0.7" />
              <circle cx="90" cy="130" r="5" fill="#93C5FD" opacity="0.5" />
            </svg>

            {/* Accent Border frame */}
            <div className="absolute inset-4 rounded-xl border border-gray-100/50 pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
