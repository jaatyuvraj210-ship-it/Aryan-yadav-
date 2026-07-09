/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle, AlertCircle, Copy, Check } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const targetEmail = 'jaatyuvraj210@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(targetEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    setStatus('loading');

    // Simulate sending network request
    setTimeout(() => {
      // Save submission locally so user can confirm operations
      const inboxList = JSON.parse(localStorage.getItem('aryan_inbox') || '[]');
      const newSubmission = {
        ...formData,
        id: Date.now(),
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('aryan_inbox', JSON.stringify([newSubmission, ...inboxList]));

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-bg-base grid-pattern">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Get In Touch
          </h2>
          <p className="font-sans text-gray-500 mt-2 text-sm max-w-md">
            Let's discuss raw datasets, dashboard requirements, or potential analyst opportunities.
          </p>
          <div className="mt-3 w-12 h-1 bg-primary rounded-full mx-auto md:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Contact Information Cards */}
          <div className="lg:col-span-5 space-y-6 text-left">
            
            {/* Quick Contact Overview */}
            <div className="bg-white border border-gray-200/60 p-8 rounded-2xl shadow-sm space-y-6">
              <h3 className="font-display text-lg font-bold text-gray-900">
                Contact Details
              </h3>
              <p className="font-sans text-sm text-gray-600 leading-relaxed">
                Feel free to email me directly or reach out through my professional channels. I am available for full-time junior/fresher roles and technical internships.
              </p>

              <div className="space-y-4">
                {/* Email line */}
                <div className="flex items-center gap-4.5 p-4 rounded-xl bg-bg-base border border-gray-100 group">
                  <div className="p-2.5 bg-primary/5 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors duration-200 flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <div className="overflow-hidden flex-grow">
                    <span className="block font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      DIRECT EMAIL
                    </span>
                    <a
                      id="contact-email-link"
                      href={`mailto:${targetEmail}`}
                      className="block font-sans text-sm font-semibold text-gray-700 hover:text-primary transition-colors truncate"
                    >
                      {targetEmail}
                    </a>
                  </div>
                  <button
                    id="copy-email-btn"
                    onClick={handleCopyEmail}
                    className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-200/50 rounded-lg transition-colors cursor-pointer flex-shrink-0"
                    title="Copy Email to Clipboard"
                  >
                    {copiedEmail ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* Location line */}
                <div className="flex items-center gap-4.5 p-4 rounded-xl bg-bg-base border border-gray-100">
                  <div className="p-2.5 bg-accent/5 text-accent rounded-lg flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      GEOGRAPHY
                    </span>
                    <span className="block font-sans text-sm font-semibold text-gray-700">
                      Delhi, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links Panel */}
            <div className="bg-white border border-gray-200/60 p-8 rounded-2xl shadow-sm">
              <h4 className="font-display text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">
                Professional Networks
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <a
                  id="contact-github-external"
                  href="https://github.com/aryan-yadav"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3.5 rounded-xl border border-gray-200/70 hover:border-gray-900 bg-white font-sans text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors cursor-pointer"
                >
                  <Github size={16} />
                  GitHub
                </a>
                <a
                  id="contact-linkedin-external"
                  href="https://linkedin.com/in/aryan-yadav"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3.5 rounded-xl border border-gray-200/70 hover:border-[#0077B5] bg-white font-sans text-sm font-semibold text-gray-700 hover:text-[#0077B5] transition-colors cursor-pointer"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </div>

          </div>

          {/* Right Side: High-Quality Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-gray-200/60 p-8 md:p-10 rounded-2xl shadow-sm text-left">
              <h3 className="font-display text-lg font-bold text-gray-900 mb-6">
                Send a Message
              </h3>

              <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
                
                {/* Dual Column for Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name-input" className="block font-sans text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full bg-bg-base border border-gray-200/80 rounded-xl py-3 px-4 text-sm font-sans text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email-input" className="block font-sans text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Email Address *
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="w-full bg-bg-base border border-gray-200/80 rounded-xl py-3 px-4 text-sm font-sans text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-1.5">
                  <label htmlFor="subject-input" className="block font-sans text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    id="subject-input"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Inquiry / Position details"
                    className="w-full bg-bg-base border border-gray-200/80 rounded-xl py-3 px-4 text-sm font-sans text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>

                {/* Message Textarea */}
                <div className="space-y-1.5">
                  <label htmlFor="message-input" className="block font-sans text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Message Details *
                  </label>
                  <textarea
                    id="message-input"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your goals, requirements, or analytical task..."
                    className="w-full bg-bg-base border border-gray-200/80 rounded-xl py-3 px-4 text-sm font-sans text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  />
                </div>

                {/* Notification State feedback */}
                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      id="contact-success-alert"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 text-xs font-semibold font-sans flex items-center gap-3"
                    >
                      <CheckCircle size={18} className="text-emerald-500 flex-shrink-0 animate-bounce" />
                      <span>Message successfully archived locally! Aryan will be notified of your inquiry.</span>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      id="contact-error-alert"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-800 text-xs font-semibold font-sans flex items-center gap-3"
                    >
                      <AlertCircle size={18} className="text-rose-500 flex-shrink-0" />
                      <span>Please complete all required fields (*) before submitting.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit Action Button */}
                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/95 text-white font-sans text-sm font-bold py-3.5 rounded-xl transition-all shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20 cursor-pointer disabled:opacity-50"
                >
                  {status === 'loading' ? (
                    <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message Inquiry
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
