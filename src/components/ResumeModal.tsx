/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { X, Download, FileText, Briefcase, GraduationCap, Award, MapPin, Mail, Phone, Calendar } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="resume-modal-overlay"
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 md:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        id="resume-modal-card"
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ type: 'spring', damping: 26, stiffness: 130 }}
        className="bg-white border border-gray-200/60 max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl relative flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header controls */}
        <div className="border-b border-gray-100 p-5 flex items-center justify-between bg-gray-50/50 flex-shrink-0">
          <div className="flex items-center gap-2">
            <FileText className="text-primary" size={20} />
            <h2 className="font-display text-base font-bold text-gray-900">
              Curriculum Vitae — Aryan Yadav
            </h2>
          </div>
          
          <div className="flex items-center gap-2.5">
            <button
              id="print-resume-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 font-sans text-xs font-bold text-gray-700 hover:text-gray-900 bg-white border border-gray-200 px-3.5 py-2 rounded-xl cursor-pointer transition-colors"
            >
              Print / Save PDF
            </button>
            <button
              id="close-resume-modal"
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-900 border border-gray-200/40 bg-white rounded-xl transition-colors cursor-pointer"
              title="Close Resume View"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="overflow-y-auto p-8 md:p-12 space-y-8 text-left text-gray-800 font-sans text-sm leading-relaxed">
          
          {/* 1. Resume Name and details */}
          <div className="border-b border-gray-200 pb-8 flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="space-y-1">
              <h1 className="font-display text-3xl font-extrabold text-gray-900">
                Aryan Yadav
              </h1>
              <span className="block text-primary font-bold text-base tracking-wide uppercase">
                Aspiring Data Analyst
              </span>
            </div>
            
            <div className="space-y-2 text-xs font-mono font-semibold text-gray-500">
              <div className="flex items-center gap-2">
                <Mail size={13} className="text-gray-400" />
                <a href="mailto:jaatyuvraj210@gmail.com" className="hover:text-primary">
                  jaatyuvraj210@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={13} className="text-gray-400" />
                <span>Delhi, India</span>
              </div>
            </div>
          </div>

          {/* 2. Professional Summary */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold text-gray-900 uppercase tracking-widest border-l-2 border-primary pl-3.5">
              Professional Summary
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Highly motivated and detail-oriented aspiring Data Analyst. Proficient in transforming raw transactional and operational datasets into visual executive summaries and clean relational structures. Hands-on experience executing regression modeling and segment clustering in Python, managing schemas in SQL, and creating advanced dynamic dashboards in Power BI. Demonstrates high adaptability, analytical discipline, and a strong business-first approach to solving data challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Experience and Projects */}
            <div className="md:col-span-8 space-y-8">
              
              {/* Experience */}
              <div className="space-y-4">
                <h3 className="font-display text-sm font-bold text-gray-900 uppercase tracking-widest border-l-2 border-accent pl-3.5">
                  Professional Experience
                </h3>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-1">
                    <span className="font-display text-base font-bold text-gray-900">
                      Data Analyst Intern
                    </span>
                    <span className="font-mono text-xs text-gray-400 font-semibold flex items-center gap-1.5">
                      <Calendar size={12} />
                      Jan 2026 - May 2026
                    </span>
                  </div>
                  <div className="font-sans text-xs font-bold text-primary">
                    Mindmore • Intern
                  </div>
                  <ul className="list-disc list-inside space-y-1.5 text-gray-600 text-sm pl-1.5">
                    <li>Collaborated directly with product and operations teams to scrub, format, and audit daily marketing datasets, verifying schema integrity.</li>
                    <li>Wrote automated Python scripts for exploratory data analysis, decreasing recurring database diagnostics reporting intervals by 15%.</li>
                    <li>Designed interactive ad-hoc operational tracking dashboards in Power BI to monitor departmental key performance indicators.</li>
                  </ul>
                </div>
              </div>

              {/* Education */}
              <div className="space-y-4">
                <h3 className="font-display text-sm font-bold text-gray-900 uppercase tracking-widest border-l-2 border-emerald-500 pl-3.5">
                  Education Details
                </h3>

                <div className="space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-1">
                    <span className="font-display text-base font-bold text-gray-900">
                      BA Programming
                    </span>
                    <span className="font-mono text-xs text-gray-400 font-semibold flex items-center gap-1.5">
                      <Calendar size={12} />
                      2024 - Present
                    </span>
                  </div>
                  <div className="font-sans text-xs font-bold text-gray-600">
                    Delhi University School of Open Learning (SOL)
                  </div>
                  <p className="text-gray-600">
                    Acquiring fundamental knowledge of computing paradigms, software models, logic analysis, and computer science frameworks.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Skills & Technical Toolsets */}
            <div className="md:col-span-4 space-y-6">
              
              {/* Technical Skills Box */}
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 space-y-4">
                <h4 className="font-display text-xs font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2">
                  <Award size={14} className="text-primary" />
                  Technical Toolkit
                </h4>

                <div className="space-y-3">
                  <div>
                    <span className="block font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                      Programming & DB
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {['Python', 'SQL', 'MySQL'].map(skill => (
                        <span key={skill} className="font-mono text-[10px] font-bold text-gray-700 bg-white border border-gray-200/50 px-2 py-0.5 rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                      Libraries & Frameworks
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'].map(skill => (
                        <span key={skill} className="font-mono text-[10px] font-bold text-gray-700 bg-white border border-gray-200/50 px-2 py-0.5 rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                      BI & Visuals
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {['Power BI', 'Excel', 'Power Query'].map(skill => (
                        <span key={skill} className="font-mono text-[10px] font-bold text-gray-700 bg-white border border-gray-200/50 px-2 py-0.5 rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                      Methodologies
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {['Data Cleaning', 'Statistics', 'EDA', 'Dashboard Design'].map(skill => (
                        <span key={skill} className="font-mono text-[10px] font-bold text-gray-700 bg-white border border-gray-200/50 px-2 py-0.5 rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Certifications Box */}
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 space-y-3">
                <h4 className="font-display text-xs font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2">
                  <Award size={14} className="text-emerald-500" />
                  Certifications
                </h4>
                <ul className="space-y-2 text-xs font-sans text-gray-600">
                  <li className="font-bold text-gray-900">Complete Data Analyst Program</li>
                  <li className="text-gray-500 pl-2 border-l border-gray-200">Dice Academy (2025)</li>
                  <li className="font-bold text-gray-900 mt-2">Google Data Analytics</li>
                  <li className="text-gray-500 pl-2 border-l border-gray-200">Coursera (2025)</li>
                </ul>
              </div>

            </div>

          </div>

        </div>

        {/* Modal Footer actions */}
        <div className="border-t border-gray-100 p-5 bg-gray-50/50 flex items-center justify-end gap-3 flex-shrink-0">
          <button
            id="modal-resume-close-btn"
            onClick={onClose}
            className="font-sans text-xs font-bold text-gray-600 hover:text-gray-900 py-2.5 px-5 rounded-xl cursor-pointer"
          >
            Close Viewer
          </button>
          
          <button
            id="modal-resume-download-btn"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary/95 text-white font-sans text-xs font-bold py-2.5 px-5 rounded-xl cursor-pointer shadow-md shadow-primary/15"
          >
            <Download size={14} />
            Download Resume PDF
          </button>
        </div>

      </motion.div>
    </div>
  );
}
