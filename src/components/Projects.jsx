import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import falakCover from '../assets/projects/falak-cover.jpg';
import falakFullpage from '../assets/projects/falak-fullpage.jpg';
import falakProducts from '../assets/projects/falak-products.jpg';

import yushaCover from '../assets/projects/yusha-cover.jpg';
import yushaManufacturing from '../assets/projects/yusha-manufacturing.jpg';
import yushaProducts from '../assets/projects/yusha-products.jpg';

import zamanCover from '../assets/projects/zaman-cover.jpg';
import zamanServices from '../assets/projects/zaman-services.jpg';
import zamanProjects from '../assets/projects/zaman-projects.jpg';
import zamanStory from '../assets/projects/zaman-story.jpg';

import bcCover from '../assets/projects/brightclouds-cover.jpg';
import bcServices from '../assets/projects/brightclouds-services.jpg';
import bcAbout from '../assets/projects/brightclouds-about.jpg';

const FILTERS = ['All', 'Web Design', 'Corporate Websites', 'WordPress', 'Digital Solutions'];

const PROJECTS = [
  {
    id: 'falak-pack',
    number: '01',
    title: 'Falak Pack',
    categoryLabel: 'Packaging & Manufacturing Website',
    categories: ['Web Design', 'Corporate Websites', 'WordPress'],
    shortDescription:
      'Modern corporate website for a UAE-based packaging manufacturer, featuring products, manufacturing capabilities, sustainability and company information.',
    tech: ['WordPress', 'Elementor', 'HTML', 'CSS'],
    liveUrl: 'https://paleturquoise-shark-806929.hostingersite.com',
    cover: falakCover,
    detail: {
      title: 'Falak Pack — Packaging & Manufacturing Website',
      category: 'Corporate Website · Manufacturing · Packaging',
      overview:
        "I designed and developed a professional corporate website for Falak Pack, a UAE-based packaging manufacturer. The website presents the company's products, capabilities, values, manufacturing strengths, and business information through a clean and structured interface.",
      contribution: [
        'Designed the overall website structure and page layouts',
        'Developed responsive sections for desktop and mobile',
        'Created the company introduction and brand-focused hero sections',
        'Designed product showcase sections',
        'Built mission, vision, values and company statistics sections',
        'Created manufacturing and sustainability-focused content sections',
        'Developed clear CTA and contact-focused areas',
        'Optimized the layout for a professional corporate presentation',
      ],
      gallery: [
        { src: falakFullpage, label: 'Falak Pack — About Us (full page)' },
        { src: falakProducts, label: 'Falak Pack — Product Showcase' },
      ],
    },
  },
  {
    id: 'yusha-tissue-industry',
    number: '02',
    title: 'Yusha Tissue Industry',
    categoryLabel: 'Paper & Packaging Website',
    categories: ['Web Design', 'Corporate Websites', 'WordPress'],
    shortDescription:
      'Professional corporate website showcasing paper and packaging products, manufacturing capabilities, technology, quality standards and company information.',
    tech: ['WordPress', 'Elementor', 'HTML', 'CSS'],
    liveUrl: 'https://darkgoldenrod-tiger-277822.hostingersite.com',
    cover: yushaCover,
    detail: {
      title: 'Yusha Tissue Industry — Corporate Website',
      category: 'Corporate Website · Paper & Packaging · Manufacturing',
      overview:
        'I designed and developed a professional website for Yusha Tissue Industry, presenting its paper and packaging products, manufacturing capabilities, company values, technology, quality standards, and business information in a modern corporate interface.',
      contribution: [
        'Designed the homepage and corporate page layouts',
        'Created the hero section with industrial imagery',
        'Developed company story and statistics sections',
        'Designed mission, vision and values presentation',
        'Created manufacturing and advanced technology sections',
        'Developed product-oriented content areas',
        'Designed quality and sustainability sections',
        'Created a professional contact page with contact information and map',
        'Ensured responsive and consistent layouts across the website',
      ],
      gallery: [
        { src: yushaManufacturing, label: 'Advanced Technology & Manufacturing' },
        { src: yushaProducts, label: 'Product Range' },
      ],
    },
  },
  {
    id: 'zaman-digital-solutions',
    number: '03',
    title: 'Zaman Digital Solutions',
    categoryLabel: 'Digital Solutions Website',
    categories: ['Web Design', 'Digital Solutions', 'WordPress'],
    shortDescription:
      'Premium dark-themed website showcasing digital services, projects, client results, testimonials, FAQs and technology expertise.',
    tech: ['WordPress', 'Elementor', 'HTML', 'CSS', 'JavaScript'],
    liveUrl: null,
    cover: zamanCover,
    detail: {
      title: 'Zaman — Digital Solutions & Training Website',
      category: 'Digital Solutions · Digital Marketing · Web Development',
      overview:
        'I designed and developed a modern dark-themed website for Zaman Digital Solutions & Training. The website focuses on presenting digital services, successful projects, client trust, measurable results, technologies, and conversion-focused content in a premium visual style.',
      contribution: [
        'Designed the premium dark-themed visual interface',
        'Developed the homepage structure and responsive layouts',
        'Created digital services sections',
        'Designed project and case-study showcase cards',
        'Created results and business-growth sections',
        'Developed testimonials and FAQ sections',
        'Designed technology and platform showcase',
        'Added conversion-focused CTA sections',
        'Organized content into a clear user journey',
        'Optimized the interface for responsive viewing',
      ],
      gallery: [
        { src: zamanServices, label: 'Digital Services' },
        { src: zamanProjects, label: 'Projects / Case Studies' },
        { src: zamanStory, label: 'About & Story' },
      ],
    },
  },
  {
    id: 'bright-clouds-technical-services',
    number: '04',
    title: 'Bright Clouds Technical Services',
    categoryLabel: 'Technical Services Website',
    categories: ['Web Design', 'Corporate Websites', 'WordPress'],
    shortDescription:
      'Professional corporate website presenting technical solutions including Interior Fit-Out, Civil Works, MEP Solutions and Maintenance Services.',
    tech: ['WordPress', 'Elementor', 'HTML', 'CSS'],
    liveUrl: 'https://brightcloudsuae.com',
    cover: bcCover,
    detail: {
      title: 'Bright Clouds Technical Services — Corporate Website',
      category: 'Corporate Website · Technical Services · Business Website',
      overview:
        "I designed and developed a professional corporate website for Bright Clouds Technical Services, focused on clearly presenting the company's technical solutions and service offerings through a structured, modern and responsive interface.",
      contribution: [
        'Designed the overall corporate website structure',
        'Created the main services presentation',
        'Developed service-focused sections',
        "Organized the website around the company's core technical solutions",
        'Designed professional CTA sections',
        'Created responsive layouts for different screen sizes',
        'Maintained consistent typography, spacing and visual hierarchy',
        'Focused on clear service communication and user navigation',
      ],
      gallery: [
        { src: bcServices, label: 'Core Services — Interior Fit-Out, Civil Works, MEP, Maintenance' },
        { src: bcAbout, label: 'About Us' },
      ],
    },
  },
];

const ProjectCard = ({ project, index, onOpen }) => (
  <motion.div
    data-aos="fade-up"
    data-aos-delay={index * 100}
    className="group relative bg-white rounded-[2rem] overflow-hidden border border-gray-200 shadow-[0_15px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.14)] transition-all duration-500 flex flex-col"
  >
    {/* Cover Image */}
    <div className="relative w-full aspect-[16/11] overflow-hidden bg-gray-100">
      <img
        src={project.cover}
        alt={`${project.title} website preview`}
        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
        loading="lazy"
      />
      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Number badge */}
      <div className="absolute top-5 left-5 w-11 h-11 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center font-serif italic font-bold text-[#ff2a2a] shadow-md">
        {project.number}
      </div>

      {/* View case study pill on hover */}
      <button
        onClick={() => onOpen(project)}
        className="absolute bottom-5 right-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 px-5 py-2.5 rounded-full bg-white text-black text-sm font-bold flex items-center gap-2 shadow-lg hover:bg-[#ff2a2a] hover:text-white"
      >
        View Case Study
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </button>
    </div>

    {/* Content */}
    <div className="flex flex-col flex-1 p-7 md:p-8">
      <span className="text-xs font-bold tracking-[0.15em] uppercase text-[#ff2a2a] mb-2">
        {project.categoryLabel}
      </span>
      <h3 className="text-2xl md:text-[1.7rem] font-black text-gray-900 tracking-tight mb-3">
        {project.title}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed font-medium mb-6">
        {project.shortDescription}
      </p>

      {/* Tech badges */}
      <div className="flex flex-wrap gap-2 mb-7">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-[11px] font-bold tracking-wide px-3 py-1.5 rounded-full bg-[#f4f4f4] text-gray-700 border border-gray-200"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-2">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center px-5 py-3 rounded-full bg-black text-white text-sm font-bold hover:bg-[#ff2a2a] transition-colors duration-300"
          >
            Live Website
          </a>
        ) : (
          <span
            title="Live URL not provided yet"
            className="flex-1 text-center px-5 py-3 rounded-full bg-gray-100 text-gray-400 text-sm font-bold cursor-not-allowed select-none"
          >
            Live Website — URL Required
          </span>
        )}
        <button
          onClick={() => onOpen(project)}
          className="flex-1 text-center px-5 py-3 rounded-full border-2 border-black text-black text-sm font-bold hover:bg-black hover:text-white transition-colors duration-300"
        >
          View Case Study
        </button>
      </div>
    </div>
  </motion.div>
);

const CaseStudyModal = ({ project, onClose }) => {
  if (!project) return null;
  const { detail } = project;

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-start md:items-center justify-center p-0 md:p-6 overflow-y-auto"
      >
        <motion.div
          key="panel"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full md:max-w-4xl md:rounded-[2rem] bg-white overflow-hidden md:my-10 shadow-2xl"
        >
          {/* Hero */}
          <div className="relative w-full aspect-[16/9] bg-gray-100">
            <img src={project.cover} alt={detail.title} className="w-full h-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

            <button
              onClick={onClose}
              aria-label="Close case study"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg transition-colors"
            >
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="absolute bottom-6 left-6 right-6 md:left-10 md:right-10">
              <span className="text-xs font-bold tracking-[0.15em] uppercase text-white/80">
                {detail.category}
              </span>
              <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight mt-1">
                {detail.title}
              </h2>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 md:p-10">
            <p className="text-gray-600 text-base md:text-lg leading-relaxed font-medium mb-8">
              {detail.overview}
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-sm font-black uppercase tracking-wide text-gray-900 mb-4">
                  My Contribution
                </h4>
                <ul className="space-y-2.5">
                  {detail.contribution.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-gray-600 text-sm font-medium">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#ff2a2a] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-black uppercase tracking-wide text-gray-900 mb-4">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-bold tracking-wide px-3.5 py-2 rounded-full bg-[#f4f4f4] text-gray-700 border border-gray-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Gallery */}
            {detail.gallery && detail.gallery.length > 0 && (
              <div className="mb-8">
                <h4 className="text-sm font-black uppercase tracking-wide text-gray-900 mb-4">
                  Project Screenshots
                </h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  {detail.gallery.map((img) => (
                    <figure
                      key={img.src}
                      className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-100"
                    >
                      <img src={img.src} alt={img.label} className="w-full h-auto object-contain" />
                      <figcaption className="text-xs font-semibold text-gray-500 px-4 py-3 bg-white border-t border-gray-100">
                        {img.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-6 py-3.5 rounded-full bg-black text-white text-sm font-bold hover:bg-[#ff2a2a] transition-colors duration-300"
                >
                  Visit Live Website
                </a>
              ) : (
                <span className="flex-1 text-center px-6 py-3.5 rounded-full bg-gray-100 text-gray-400 text-sm font-bold cursor-not-allowed select-none">
                  Live Website — URL Required
                </span>
              )}
              <button
                onClick={onClose}
                className="flex-1 text-center px-6 py-3.5 rounded-full border-2 border-black text-black text-sm font-bold hover:bg-black hover:text-white transition-colors duration-300"
              >
                Back to Projects
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="bg-white pt-24 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div data-aos="fade-up" className="max-w-2xl mb-12">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-8 shadow-sm bg-white">
            Selected Work
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.1] mb-6 tracking-tight">
            Real Projects, Real Results
          </h2>
          <p className="text-gray-500 text-base md:text-lg font-medium leading-relaxed">
            A selection of corporate and digital solutions websites I&apos;ve designed and
            developed — built with WordPress, Elementor, and clean, responsive code.
          </p>
        </div>

        {/* Filters */}
        <div data-aos="fade-up" data-aos-delay="100" className="flex flex-wrap gap-3 mb-12">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold border transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-[#ff2a2a] border-[#ff2a2a] text-white shadow-[0_10px_25px_rgba(255,42,42,0.35)]'
                  : 'bg-white border-gray-300 text-gray-600 hover:border-black hover:text-black'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-8">
          {filtered.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} onOpen={setActiveProject} />
          ))}
        </div>
      </div>

      {activeProject && (
        <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  );
};

export default Projects;
