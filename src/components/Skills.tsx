/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code, BarChart2, Database, Terminal, Settings, Layers, Star, Sparkles } from 'lucide-react';
import { skillsCategories } from '../data';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Custom icon mapping for skill categories
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Programming':
        return <Code size={18} className="text-primary" />;
      case 'Visualization':
        return <BarChart2 size={18} className="text-emerald-500" />;
      case 'Database':
        return <Database size={18} className="text-amber-500" />;
      case 'Python Libraries':
        return <Terminal size={18} className="text-violet-500" />;
      case 'Automation':
        return <Settings size={18} className="text-pink-500" />;
      case 'Core Methodologies':
        return <Layers size={18} className="text-accent" />;
      default:
        return <Sparkles size={18} className="text-primary" />;
    }
  };

  // Filter skills based on selected category tab
  const categoriesList = ['All', ...skillsCategories.map(cat => cat.title)];
  
  const displayedCategories = selectedCategory === 'All' 
    ? skillsCategories 
    : skillsCategories.filter(cat => cat.title === selectedCategory);

  return (
    <section id="skills" className="py-24 bg-bg-base grid-pattern">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Skills & Expertise
          </h2>
          <p className="font-sans text-gray-500 mt-2 text-sm max-w-md">
            Categorized technical toolkit and analysis core competencies. Select filter options below.
          </p>
          <div className="mt-3 w-12 h-1 bg-primary rounded-full mx-auto md:mx-0" />
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-12 justify-start items-center">
          {categoriesList.map((category) => (
            <button
              key={category}
              id={`skill-tab-${category.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSelectedCategory(category)}
              className={`font-sans text-xs sm:text-sm font-semibold px-4.5 py-2.5 rounded-xl cursor-pointer border transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-primary border-primary text-white shadow-md shadow-primary/10'
                  : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Categories Grid layout with Animation */}
        <motion.div
          id="skills-cards-container"
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {displayedCategories.map((category) => (
              <motion.div
                key={category.title}
                id={`skill-card-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, type: 'spring', stiffness: 90 }}
                className="bg-white border border-gray-200/60 p-7 rounded-2xl shadow-sm hover:shadow-md hover:border-gray-300/80 transition-smooth flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 border-b border-gray-100 pb-4.5 mb-5">
                    <div className="p-2.5 bg-gray-50 border border-gray-200/50 rounded-xl">
                      {getCategoryIcon(category.title)}
                    </div>
                    <h3 className="font-display text-base font-bold text-gray-900">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills Chips list */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <motion.div
                        key={skill}
                        whileHover={{ scale: 1.05 }}
                        className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200/55 px-3 py-1.5 rounded-xl cursor-default hover:bg-primary/5 hover:border-primary/20 hover:text-primary transition-all duration-150"
                      >
                        <Star size={11} className="text-primary/70" />
                        {skill}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Conceptual metadata to indicate high workmanship */}
                <div className="mt-8 pt-4 border-t border-gray-50 flex items-center justify-between text-[11px] font-mono text-gray-400">
                  <span>Status</span>
                  <span className="text-emerald-500 font-semibold uppercase tracking-wider flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    Verified Proficient
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Extra Interactive Data Analysis Visual Mockup for Craftsman Feel */}
        <motion.div
          id="skills-analytica-preview"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 p-8 bg-white border border-gray-200/60 rounded-2xl shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7 space-y-4">
            <h4 className="font-display text-lg font-bold text-gray-900 flex items-center gap-2">
              <Sparkles size={18} className="text-primary" />
              Dynamic Analytical Demonstration
            </h4>
            <p className="font-sans text-sm text-gray-600 leading-relaxed">
              Below is a simplified visualization illustrating my standard statistical workflow. In general practice, I write scripts using <strong className="text-gray-900 font-semibold">Python (Pandas & Seaborn)</strong> to compute correlation coefficients and plot correlations across multiple features before modeling, preventing multicollinearity issues.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-gray-400 pt-1">
              <span>📊 Correlation Coefficients</span>
              <span>• Matrix Dim: 4x4</span>
              <span>• Type: Pearson R</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            {/* Handcrafted Correlation Matrix Heatmap mockup */}
            <div className="w-full max-w-[280px] bg-gray-50 border border-gray-200/70 p-4 rounded-xl space-y-3">
              <div className="flex items-center justify-between border-b border-gray-200/60 pb-2">
                <span className="font-mono text-[10px] font-bold text-gray-500 uppercase">Feature Matrix</span>
                <span className="font-mono text-[10px] text-emerald-500 font-bold">R-VALUES</span>
              </div>
              
              <div className="grid grid-cols-4 gap-1.5 font-mono text-[10px] font-bold text-center">
                {/* Headers */}
                <div className="text-left text-gray-400">Var</div>
                <div className="text-gray-500">Rec</div>
                <div className="text-gray-500">Freq</div>
                <div className="text-gray-500">Mon</div>

                {/* Row 1 */}
                <div className="text-left text-gray-500">Rec</div>
                <div className="bg-primary text-white p-1 rounded font-bold">1.0</div>
                <div className="bg-blue-200 text-blue-800 p-1 rounded">-0.4</div>
                <div className="bg-blue-100 text-blue-700 p-1 rounded">-0.2</div>

                {/* Row 2 */}
                <div className="text-left text-gray-500">Freq</div>
                <div className="bg-blue-200 text-blue-800 p-1 rounded">-0.4</div>
                <div className="bg-primary text-white p-1 rounded font-bold">1.0</div>
                <div className="bg-blue-400 text-white p-1 rounded">0.7</div>

                {/* Row 3 */}
                <div className="text-left text-gray-500">Mon</div>
                <div className="bg-blue-100 text-blue-700 p-1 rounded">-0.2</div>
                <div className="bg-blue-400 text-white p-1 rounded">0.7</div>
                <div className="bg-primary text-white p-1 rounded font-bold">1.0</div>
              </div>

              <div className="pt-1.5 flex items-center justify-between text-[9px] font-sans text-gray-400">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> High Positive
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-blue-100 rounded-full" /> Inverse Correlation
                </span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
