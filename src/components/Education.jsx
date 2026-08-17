import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ditDiploma from '../assets/certificates/dit-diploma.jpg';
import appDevCert from '../assets/certificates/app-dev-cert.jpg';

const EDUCATION = [
  {
    degree: 'BS Computer Science',
    institute: 'Qurtuba University of Science & Information Technology',
    years: '2020 – 2024',
  },
  {
    degree: 'FSc Engineering',
    institute: 'Khyber School & College',
    years: '2018 – 2020',
  },
  {
    degree: 'Matriculation',
    institute: 'Muhammad Akram Khan School & College',
    years: '2016 – 2017',
  },
];

const CERTIFICATIONS = [
  {
    title: 'Diploma in Information Technology (DIT)',
    issuer: 'Khyber Pakhtunkhwa Trade Testing Board, Peshawar',
    date: '2019 – 2021',
    image: ditDiploma,
  },
  {
    title: 'Application Development',
    issuer: 'USAID · UNDP Pakistan — FATA Economic Revitalization Programme',
    date: 'Nov 2024 – Jan 2025',
    image: appDevCert,
  },
  {
    title: 'Advanced Web Development',
    issuer: '3-Month Certification',
    date: '2026',
    image: null,
  },
];

const CertModal = ({ cert, onClose }) => (
  <AnimatePresence>
    {cert && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-sm flex items-center justify-center p-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
        >
          <button
            onClick={onClose}
            aria-label="Close certificate preview"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg z-10"
          >
            <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img src={cert.image} alt={cert.title} className="w-full h-auto object-contain" />
          <div className="p-6 border-t border-gray-100">
            <h4 className="text-lg font-black text-gray-900">{cert.title}</h4>
            <p className="text-sm text-gray-500 font-medium mt-1">{cert.issuer} · {cert.date}</p>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

const Education = () => {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section
      id="education"
      className="bg-[#0a0a0a] pt-24 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans border-t border-gray-900"
    >
      {/* subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#ff2a2a]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div data-aos="fade-up" className="max-w-2xl mb-16">
          <div className="inline-block border border-white/15 rounded-full px-5 py-1.5 text-sm text-white/70 font-bold mb-8 bg-white/5">
            Background
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6 tracking-tight">
            Education &amp; Certifications
          </h2>
          <p className="text-white/50 text-base md:text-lg font-medium leading-relaxed mb-8">
            My academic background and the certifications that have shaped my journey as a developer and instructor.
          </p>
          <a
            href="/files/Sadia_Khan_CV.pdf"
            download="Sadia_Khan_CV.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-bold hover:bg-[#ff2a2a] hover:text-white transition-colors duration-300"
          >
            Download Full CV
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
            </svg>
          </a>
        </div>

        <div className="grid lg:grid-cols-5 gap-14">
          {/* Education Timeline */}
          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-2">
            <h3 className="text-sm font-black uppercase tracking-[0.15em] text-[#ff2a2a] mb-8">
              Education
            </h3>
            <div className="relative pl-8">
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/15" />
              <div className="space-y-10">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="relative">
                    <span className="absolute -left-8 top-1.5 w-3.5 h-3.5 rounded-full bg-[#ff2a2a] ring-4 ring-[#ff2a2a]/20" />
                    <span className="text-xs font-bold tracking-wide text-white/40 uppercase">
                      {edu.years}
                    </span>
                    <h4 className="text-xl font-black text-white mt-1">{edu.degree}</h4>
                    <p className="text-white/50 text-sm font-medium mt-1">{edu.institute}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div data-aos="fade-up" data-aos-delay="200" className="lg:col-span-3">
            <h3 className="text-sm font-black uppercase tracking-[0.15em] text-[#ff2a2a] mb-8">
              Certifications
            </h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="group bg-white/[0.04] border border-white/10 rounded-2xl overflow-hidden hover:border-white/25 transition-colors duration-300 flex flex-col"
                >
                  {cert.image ? (
                    <button
                      onClick={() => setActiveCert(cert)}
                      className="relative w-full aspect-[4/3] overflow-hidden bg-white/5"
                    >
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-xs font-bold px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/30">
                          View Certificate
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div className="relative w-full aspect-[4/3] flex items-center justify-center bg-white/[0.03]">
                      <svg className="w-12 h-12 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                  )}
                  <div className="p-5 flex-1 flex flex-col">
                    <h4 className="text-base font-black text-white leading-snug mb-1.5">
                      {cert.title}
                    </h4>
                    <p className="text-white/45 text-xs font-medium leading-relaxed mb-1">
                      {cert.issuer}
                    </p>
                    <span className="text-[11px] font-bold tracking-wide text-[#ff2a2a] mt-auto pt-2">
                      {cert.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CertModal cert={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
};

export default Education;
