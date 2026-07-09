/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, CheckCircle, ExternalLink, ShieldAlert, Award as MedalIcon, X, FileText } from 'lucide-react';
import { Certificate } from '../types';
import { certificatesData } from '../data';

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="py-24 bg-white border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Professional Certifications
          </h2>
          <p className="font-sans text-gray-500 mt-2 text-sm max-w-md">
            Verified proof of specialized training and industry analytical credentials.
          </p>
          <div className="mt-3 w-12 h-1 bg-primary rounded-full mx-auto md:mx-0" />
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificatesData.map((cert) => (
            <motion.div
              key={cert.id}
              id={`certificate-card-${cert.id}`}
              whileHover={{ y: -4 }}
              className="bg-white border border-gray-200/60 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-gray-300/80 transition-smooth flex flex-col justify-between text-left"
            >
              <div className="space-y-4">
                {/* Badge Header icon */}
                <div className="flex items-start justify-between">
                  <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl">
                    <Award className="text-primary" size={24} />
                  </div>
                  
                  {cert.credentialId && (
                    <span className="font-mono text-[9px] font-bold text-gray-400 uppercase bg-gray-100/80 border border-gray-200/20 px-2 py-0.5 rounded-md">
                      ID: {cert.credentialId.split('-').pop()}
                    </span>
                  )}
                </div>

                {/* Info block */}
                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-bold text-gray-900 leading-snug">
                    {cert.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500 font-sans font-semibold">
                    <span className="text-gray-800">{cert.issuer}</span>
                    <span className="text-gray-300">•</span>
                    <span>{cert.issueDate}</span>
                  </div>
                </div>

                {/* List of skills masteries */}
                <div className="space-y-1.5 pt-2">
                  <span className="block font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Core Focus Covered
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {cert.skillsLearned.map((skill) => (
                      <span
                        key={skill}
                        className="font-sans text-[10px] font-semibold text-gray-600 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-4 border-t border-gray-50">
                <button
                  id={`verify-cert-btn-${cert.id}`}
                  onClick={() => setSelectedCert(cert)}
                  className="w-full flex items-center justify-center gap-1.5 font-sans text-xs font-bold text-primary hover:text-primary/80 transition-colors cursor-pointer py-2 bg-primary/5 hover:bg-primary/10 rounded-xl"
                >
                  Verify Credentials
                  <ExternalLink size={12} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Credentials Verification Modal Overlay */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              id="credential-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-6"
              onClick={() => setSelectedCert(null)}
            >
              <motion.div
                id="credential-modal-card"
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: 'spring', damping: 25 }}
                className="bg-white border border-gray-200/60 max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl relative p-8 text-left space-y-6"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  id="close-cert-modal"
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-5 right-5 p-1.5 rounded-xl border border-gray-100 text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>

                {/* Modal Title Badge */}
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-2xl">
                    <CheckCircle className="text-emerald-500 animate-pulse" size={28} />
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                      SYSTEM INTEGRITY AUDIT
                    </span>
                    <h3 className="font-display text-lg font-extrabold text-gray-900 leading-tight">
                      Credential Verification Passed
                    </h3>
                  </div>
                </div>

                <div className="h-[1px] bg-gray-100 my-1" />

                {/* Certificate Specific parameters */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="block font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      CERTIFICATION TITLE
                    </span>
                    <span className="block font-display text-base font-bold text-gray-900">
                      {selectedCert.title}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="block font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        ISSUING BODY
                      </span>
                      <span className="block font-sans text-sm font-semibold text-gray-700">
                        {selectedCert.issuer}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <span className="block font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        ISSUE DATE
                      </span>
                      <span className="block font-sans text-sm font-semibold text-gray-700">
                        {selectedCert.issueDate}
                      </span>
                    </div>
                  </div>

                  {selectedCert.credentialId && (
                    <div className="space-y-1">
                      <span className="block font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        REGISTRATION ID
                      </span>
                      <code className="block font-mono text-xs text-gray-600 bg-gray-50 border border-gray-100 p-2.5 rounded-lg select-all">
                        {selectedCert.credentialId}
                      </code>
                    </div>
                  )}

                  <div className="space-y-2">
                    <span className="block font-sans text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      VERIFIED FOCUS TOPICS
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedCert.skillsLearned.map((skill) => (
                        <span
                          key={skill}
                          className="font-sans text-xs font-semibold text-gray-800 bg-gray-100 px-3 py-1 rounded-lg"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    id="modal-credential-done"
                    onClick={() => setSelectedCert(null)}
                    className="flex-1 text-center bg-gray-900 hover:bg-gray-800 text-white font-sans text-xs font-bold py-3.5 rounded-xl transition-all cursor-pointer shadow-sm"
                  >
                    Done Verification
                  </button>
                  <a
                    id="modal-credential-pdf"
                    href="https://github.com/aryan-yadav"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center p-3 text-gray-600 border border-gray-200 hover:border-gray-300 bg-white rounded-xl hover:text-gray-900 transition-colors cursor-pointer"
                    title="Download Credential Record PDF"
                  >
                    <FileText size={18} />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
