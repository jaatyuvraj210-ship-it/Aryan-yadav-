/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ExternalLink, Github, ArrowRight, Layers } from 'lucide-react';
import { Project } from '../types';
import { projectsData } from '../data';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  // Animation variables for cards grid
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 90, damping: 15 }
    }
  };

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Featured Analytics Projects
          </h2>
          <p className="font-sans text-gray-500 mt-2 text-sm max-w-lg">
            Practical case studies transforming complex, raw data stores into clean business recommendations.
          </p>
          <div className="mt-3 w-12 h-1 bg-primary rounded-full mx-auto md:mx-0" />
        </div>

        {/* Projects Cards Grid */}
        <motion.div
          id="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              id={`project-card-${project.id}`}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="group bg-white border border-gray-200/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-gray-300/80 transition-smooth flex flex-col justify-between h-full"
            >
              {/* Card Header Thumbnail Container */}
              <div className="relative overflow-hidden aspect-[16/10] bg-gray-100 border-b border-gray-100">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                
                {/* Accent overlay shown on hover */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                {/* Project Category Tag */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border border-gray-200/50 px-3 py-1 rounded-full text-[10px] font-mono font-bold text-gray-800 uppercase tracking-widest shadow-sm">
                  {project.category}
                </div>
              </div>

              {/* Card Body content */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div className="space-y-3">
                  <h3 className="font-display text-lg font-bold text-gray-900 leading-snug group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="font-sans text-gray-600 text-sm leading-relaxed line-clamp-3">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tech Stack Pills List */}
                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] font-semibold text-gray-500 bg-gray-100 border border-gray-200/30 px-2 py-0.5 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="font-mono text-[10px] font-bold text-gray-400 bg-gray-50 border border-gray-200/20 px-2 py-0.5 rounded-md">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer Action items */}
                <div className="mt-8 pt-5 border-t border-gray-100 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-3">
                    {/* Github link button */}
                    <a
                      id={`project-github-link-${project.id}`}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 border border-gray-100 rounded-xl transition-colors cursor-pointer"
                      title="View GitHub Repository"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github size={16} />
                    </a>
                    
                    {/* Live demo link button (only if present) */}
                    {project.liveUrl && (
                      <a
                        id={`project-live-link-${project.id}`}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-500 hover:text-primary hover:bg-primary/5 border border-gray-100 rounded-xl transition-colors cursor-pointer"
                        title="View Live Demo"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>

                  {/* Primary card selection link trigger */}
                  <button
                    id={`project-case-study-btn-${project.id}`}
                    onClick={() => onSelectProject(project)}
                    className="flex items-center gap-1.5 font-sans text-xs font-bold text-primary hover:text-primary/80 transition-colors cursor-pointer"
                  >
                    Read Case Study
                    <ArrowRight size={13} className="transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
