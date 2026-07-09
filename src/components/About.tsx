/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Award, Calendar, Landmark } from 'lucide-react';
import { timelineData } from '../data';

export default function About() {
  // Staggered layout variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 14 }
    }
  };

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case 'education':
        return <GraduationCap className="text-primary" size={20} />;
      case 'internship':
        return <Briefcase className="text-accent" size={20} />;
      case 'certification':
        return <Award className="text-emerald-500" size={20} />;
      default:
        return <GraduationCap className="text-primary" size={20} />;
    }
  };

  return (
    <section id="about" className="py-24 bg-white border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            About Me
          </h2>
          <div className="mt-3 w-12 h-1 bg-primary rounded-full mx-auto md:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Descriptive Profile Cards */}
          <motion.div
            id="about-bio"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-6 space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className="bg-bg-base border border-gray-200/50 p-8 rounded-2xl shadow-sm space-y-4"
            >
              <h3 className="font-display text-xl font-bold text-gray-900">
                Data Enthusiast & Problem Solver
              </h3>
              <p className="font-sans text-gray-600 leading-relaxed">
                I am <strong className="text-gray-900 font-semibold">Aryan Yadav</strong>, currently pursuing my <strong className="text-gray-900 font-semibold">BA Programming</strong> degree from <strong className="text-gray-900 font-semibold">Delhi University School of Open Learning (SOL)</strong>.
              </p>
              <p className="font-sans text-gray-600 leading-relaxed">
                I recently completed a comprehensive professional Data Analyst course at <strong className="text-primary font-semibold">Dice Academy</strong>, where I developed advanced competencies in <strong className="text-gray-900 font-semibold">SQL</strong>, <strong className="text-gray-900 font-semibold">Python</strong>, and <strong className="text-gray-900 font-semibold">Power BI</strong> while executing highly practical analytic projects.
              </p>
              <p className="font-sans text-gray-600 leading-relaxed">
                Furthermore, my internship at <strong className="text-gray-900 font-semibold">Mindmore</strong> provided me with invaluable real-world exposure to collaborative development cycles, data pipelines, and presenting insights to cross-functional stakeholders.
              </p>
              <p className="font-sans text-gray-600 leading-relaxed">
                As a passionate fresher, my goal is to extract intelligence from unstructured datasets, optimize business intelligence dashboards, and continually sharpen my statistical capabilities to solve complex problems.
              </p>
            </motion.div>

            {/* Quick stats grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-4"
            >
              <div className="border border-gray-200/60 p-5 rounded-2xl bg-white text-center">
                <span className="block font-display text-3xl font-extrabold text-primary">4+</span>
                <span className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider">Major Tools Mastered</span>
              </div>
              <div className="border border-gray-200/60 p-5 rounded-2xl bg-white text-center">
                <span className="block font-display text-3xl font-extrabold text-accent">6+</span>
                <span className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider">Analytical Projects</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Apple-inspired Timeline */}
          <motion.div
            id="about-timeline"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="bg-bg-base border border-gray-200/50 p-8 rounded-2xl shadow-sm">
              <h3 className="font-display text-xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <Landmark size={20} className="text-primary" />
                Education & Experience
              </h3>

              {/* Vertical Timeline Thread */}
              <div className="relative border-l-2 border-gray-200/80 ml-4 pl-8 space-y-12">
                {timelineData.map((item, index) => (
                  <motion.div
                    key={item.id}
                    id={`timeline-item-${item.id}`}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    className="relative group"
                  >
                    {/* Node Dot Wrapper */}
                    <div className="absolute -left-[45px] top-1 bg-white border border-gray-200/80 rounded-full p-2.5 shadow-sm group-hover:border-primary transition-colors z-10">
                      {getTimelineIcon(item.type)}
                    </div>

                    {/* Timeline Item Details */}
                    <div className="space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <h4 className="font-display text-base font-bold text-gray-900 group-hover:text-primary transition-colors">
                          {item.title}
                        </h4>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md self-start sm:self-auto">
                          <Calendar size={12} />
                          {item.duration}
                        </span>
                      </div>

                      <div className="font-sans text-sm font-semibold text-gray-700">
                        {item.organization}
                      </div>

                      <ul className="list-disc list-inside space-y-1 text-gray-600 font-sans text-sm pl-1 leading-relaxed">
                        {item.description.map((desc, idx) => (
                          <li key={idx} className="marker:text-primary/70">
                            {desc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
