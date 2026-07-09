/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Mail, Github, Linkedin, ArrowUp } from 'lucide-react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectDetails from './components/ProjectDetails';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import { Project } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Scroll position observer to show/hide scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver to auto-update active navbar item during scrolling
  useEffect(() => {
    if (selectedProject) return;

    const sections = ['home', 'projects', 'skills', 'about', 'contact'];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.2, rootMargin: '-80px 0px -40% 0px' }
      );

      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) {
          obs.observer.unobserve(obs.el);
        }
      });
    };
  }, [selectedProject]);

  // Smooth scroll helper, handling clearing project state first if necessary
  const handleNavigate = (sectionId: string) => {
    if (selectedProject) {
      setSelectedProject(null);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setActiveSection(sectionId);
  };

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'instant' });
      }
    }, 100);
  };

  return (
    <div id="portfolio-root" className="min-h-screen bg-bg-base text-text-main font-sans antialiased selection:bg-primary/15 selection:text-primary">
      {/* Custom Cursor for desktop */}
      <CustomCursor />

      {/* Navigation bar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Render dedicated project detail page OR the main portfolio sections */}
      <AnimatePresence mode="wait">
        {selectedProject ? (
          <motion.div
            key="project-details"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ProjectDetails
              project={selectedProject}
              onBack={handleCloseProject}
            />
          </motion.div>
        ) : (
          <motion.div
            key="portfolio-sections"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Hero Section */}
            <Hero
              onViewProjects={() => handleNavigate('projects')}
              onOpenResume={() => setIsResumeOpen(true)}
            />

            {/* Projects list */}
            <Projects onSelectProject={handleSelectProject} />

            {/* Skills chip categorized panels */}
            <Skills />

            {/* About bio and interactive timeline */}
            <About />

            {/* Certificates Showcase */}
            <Certificates />

            {/* Contact inbox and details */}
            <Contact />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Premium minimal footer */}
      <footer id="main-footer" className="bg-white border-t border-gray-200/50 py-12 text-left">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="font-display text-base font-bold text-gray-900 tracking-tight block">
              Aryan Yadav
            </span>
            <span className="font-sans text-xs text-gray-500 block">
              Aspiring Data Analyst Portfolio • Delhi, India
            </span>
          </div>

          {/* Social connections in footer */}
          <div className="flex items-center gap-4.5">
            <a
              id="footer-github"
              href="https://github.com/aryan-yadav"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-gray-900 transition-colors"
              title="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <a
              id="footer-linkedin"
              href="https://linkedin.com/in/aryan-yadav"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-[#0077B5] transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin size={18} />
            </a>
            <a
              id="footer-email"
              href="mailto:jaatyuvraj210@gmail.com"
              className="p-2 text-gray-400 hover:text-primary transition-colors"
              title="Send Direct Email"
            >
              <Mail size={18} />
            </a>
          </div>

          <div className="text-center md:text-right">
            <span className="font-mono text-[11px] text-gray-400">
              &copy; {new Date().getFullYear()} Aryan Yadav. Handcrafted with React.
            </span>
          </div>
        </div>
      </footer>

      {/* Interactive PDF Resume Modal */}
      <AnimatePresence>
        {isResumeOpen && (
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Tactile scroll-to-top floating button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="scroll-to-top-btn"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-30 bg-white hover:bg-gray-50 text-gray-700 hover:text-gray-950 border border-gray-200 p-3.5 rounded-xl shadow-lg cursor-pointer transition-all hover:shadow-xl"
            title="Scroll back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
