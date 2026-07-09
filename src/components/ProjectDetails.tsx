/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowLeft, Github, ExternalLink, FileText, Database, ShieldCheck, Cpu, Lightbulb, PieChart, AlertCircle } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailsProps {
  project: Project;
  onBack: () => void;
}

export default function ProjectDetails({ project, onBack }: ProjectDetailsProps) {
  return (
    <motion.div
      id="project-case-study-root"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ type: 'spring', damping: 25, stiffness: 120 }}
      className="bg-bg-base min-h-screen pt-28 pb-24 px-6 md:px-12 grid-pattern"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Back navigation header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <button
            id="case-study-back-btn"
            onClick={onBack}
            className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-gray-600 hover:text-gray-900 bg-white border border-gray-200/80 hover:border-gray-300 py-2.5 px-5 rounded-xl cursor-pointer shadow-sm transition-all duration-150"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </button>

          {/* Social/Link headers */}
          <div className="flex items-center gap-3">
            <a
              id="case-study-github"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-gray-700 bg-white border border-gray-200/80 hover:border-gray-300 py-2.5 px-5 rounded-xl cursor-pointer shadow-sm transition-all"
            >
              <Github size={15} />
              GitHub Repository
            </a>
            {project.liveUrl && (
              <a
                id="case-study-live"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-white bg-primary hover:bg-primary/95 py-2.5 px-5 rounded-xl cursor-pointer shadow-md shadow-primary/10 hover:shadow-lg transition-all"
              >
                <ExternalLink size={15} />
                Live Demo / Colab
              </a>
            )}
          </div>
        </div>

        {/* Project Header Banner card */}
        <div className="bg-white border border-gray-200/60 rounded-3xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row gap-8 items-center justify-between">
          <div className="space-y-4 max-w-2xl text-left">
            <div className="inline-flex bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              {project.category}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
              {project.title}
            </h1>
            <p className="font-sans text-gray-600 text-base md:text-lg leading-relaxed">
              {project.shortDescription}
            </p>
          </div>
          
          <div className="w-full md:w-80 aspect-[16/10] rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex-shrink-0">
            <img
              src={project.thumbnail}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Case Study Document Core */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Metadata Sidebar Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-gray-200/60 rounded-2xl p-6 space-y-6 shadow-sm">
              <h3 className="font-display text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-3">
                Project Parameters
              </h3>

              {/* Technologies list */}
              <div className="space-y-2">
                <span className="block font-sans text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Technology Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200/50 px-2.5 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Deliverable */}
              <div className="space-y-2">
                <span className="block font-sans text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Key Deliverable
                </span>
                <div className="font-sans text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <FileText size={16} className="text-primary" />
                  Interactive Analysis Case Study
                </div>
              </div>

              {/* Database Verification */}
              <div className="space-y-2">
                <span className="block font-sans text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Quality Audit
                </span>
                <div className="font-sans text-xs text-emerald-600 font-bold bg-emerald-50 border border-emerald-100/50 p-3 rounded-xl flex items-start gap-2.5">
                  <ShieldCheck size={16} className="flex-shrink-0 mt-0.5" />
                  <div>
                    Pipeline complete with data pre-processing, outlier treatment, and visual insights.
                  </div>
                </div>
              </div>
            </div>

            {/* Quick action button block inside sidebar */}
            <button
              id="sidebar-back-bottom-btn"
              onClick={onBack}
              className="w-full text-center bg-gray-50 hover:bg-gray-100 border border-gray-200/60 py-3 rounded-xl text-xs font-bold text-gray-600 hover:text-gray-900 cursor-pointer transition-colors"
            >
              Back to Overview
            </button>
          </div>

          {/* Right Column: Case Study Technical Content */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* 1. Problem Statement */}
            <div id="cs-problem" className="bg-white border border-gray-200/60 rounded-2xl p-8 space-y-4 shadow-sm text-left">
              <h2 className="font-display text-lg font-bold text-gray-900 flex items-center gap-2.5">
                <AlertCircle size={20} className="text-primary" />
                Problem Statement
              </h2>
              <p className="font-sans text-gray-600 text-sm md:text-base leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            {/* 2. Dataset Info */}
            <div id="cs-dataset" className="bg-white border border-gray-200/60 rounded-2xl p-8 space-y-4 shadow-sm text-left">
              <h2 className="font-display text-lg font-bold text-gray-900 flex items-center gap-2.5">
                <Database size={20} className="text-accent" />
                Dataset & Data Sources
              </h2>
              <p className="font-sans text-gray-600 text-sm leading-relaxed">
                {project.datasetInfo}
              </p>
            </div>

            {/* 3. Cleaning & Preprocessing */}
            <div id="cs-cleaning" className="bg-white border border-gray-200/60 rounded-2xl p-8 space-y-4 shadow-sm text-left">
              <h2 className="font-display text-lg font-bold text-gray-900 flex items-center gap-2.5">
                <ShieldCheck size={20} className="text-emerald-500" />
                Data Cleaning & Preprocessing Process
              </h2>
              <ul className="space-y-2.5">
                {project.cleaningProcess.map((step, index) => (
                  <li key={index} className="flex gap-3 items-start text-sm text-gray-600 leading-relaxed">
                    <span className="flex items-center justify-center w-5.5 h-5.5 bg-gray-100 border border-gray-200 text-gray-600 font-mono text-xs font-bold rounded-md flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Analysis Methodology */}
            <div id="cs-analysis" className="bg-white border border-gray-200/60 rounded-2xl p-8 space-y-4 shadow-sm text-left">
              <h2 className="font-display text-lg font-bold text-gray-900 flex items-center gap-2.5">
                <Cpu size={20} className="text-violet-500" />
                Analytical Stages & Modeling
              </h2>
              <ul className="space-y-3">
                {project.analysisSteps.map((step, index) => (
                  <li key={index} className="flex gap-3 items-start text-sm text-gray-600 leading-relaxed">
                    <span className="flex items-center justify-center w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5. Visualizations */}
            <div id="cs-visualizations" className="bg-white border border-gray-200/60 rounded-2xl p-8 space-y-4 shadow-sm text-left">
              <h2 className="font-display text-lg font-bold text-gray-900 flex items-center gap-2.5">
                <PieChart size={20} className="text-pink-500" />
                Visualizations & Interactive Dashboards
              </h2>
              <p className="font-sans text-gray-600 text-sm leading-relaxed">
                {project.visualizationsDescription}
              </p>
            </div>

            {/* 6. Critical Insights */}
            <div id="cs-insights" className="bg-white border border-gray-200/60 rounded-2xl p-8 space-y-4 shadow-sm text-left">
              <h2 className="font-display text-lg font-bold text-gray-900 flex items-center gap-2.5">
                <Lightbulb size={20} className="text-amber-500" />
                Critical Insights Uncovered
              </h2>
              <ul className="space-y-4">
                {project.insights.map((insight, index) => (
                  <li key={index} className="bg-gray-50 border border-gray-100 rounded-xl p-4 space-y-1.5">
                    <div className="font-display text-xs font-extrabold text-primary uppercase tracking-widest">
                      Key Discovery #{index + 1}
                    </div>
                    <p className="font-sans text-sm text-gray-700 leading-relaxed">
                      {insight}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* 7. Business Recommendations */}
            <div id="cs-recommendations" className="bg-white border border-gray-200/60 rounded-2xl p-8 space-y-4 shadow-sm text-left">
              <h2 className="font-display text-lg font-bold text-gray-900 flex items-center gap-2.5">
                <FileText size={20} className="text-teal-500" />
                Business Recommendations
              </h2>
              <ul className="space-y-3.5">
                {project.businessRecommendations.map((rec, index) => (
                  <li key={index} className="flex gap-3 items-start text-sm text-gray-600 leading-relaxed">
                    <span className="flex-shrink-0 text-emerald-500 font-bold mt-0.5">✔</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}
