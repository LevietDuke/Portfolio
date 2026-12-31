import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  Expand,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  CERTIFICATES,
  EDUCATION,
  EXPERIENCE_TIMELINE,
  SKILL_GROUPS,
} from '../data/profileData';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function CredentialsSection({ onOpenLightbox }) {
  return (
    <section
      id="skills"
      aria-label="Professional Experience, Education, Certificates, and Skills"
      className="relative bg-[#111111] border-t border-white/10 py-24 md:py-32 px-6 md:px-12 lg:px-20 z-30"
    >
      <div className="w-full max-w-7xl mx-auto space-y-24">
        {/* Part 1: Professional Experience Timeline */}
        <div id="career-timeline" className="scroll-mt-28">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-12"
          >
            <p className="text-sm md:text-lg font-bold uppercase tracking-[0.3em] text-brand-orange mb-3">
              Career Trajectory
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight text-white">
              Professional Experience.
            </h2>
          </motion.div>

          <div className="space-y-8">
            {EXPERIENCE_TIMELINE.map((exp, idx) => (
              <motion.article
                key={exp.company}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="relative rounded-3xl bg-slate-800/45 border border-white/10 p-7 sm:p-9 md:p-10 hover:border-brand-orange/40 transition-colors duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-brand-orange mb-2">
                      <Briefcase className="w-4 h-4" />
                      <span>0{idx + 1} &bull; {exp.role}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white">
                      {exp.company}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-200">
                      <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                      {exp.location}
                    </span>
                    <span className="px-4 py-1.5 rounded-full bg-brand-orange/15 border border-brand-orange/40 text-xs font-bold uppercase tracking-widest text-brand-orange">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <ul className="mt-6 space-y-4 text-slate-200 text-base md:text-lg leading-relaxed">
                  {exp.responsibilities.map((item) => (
                    <li key={item.text} className="space-y-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0 mt-1" />
                        <span>
                          {item.label && (
                            <strong className="text-white font-bold">{item.label}: </strong>
                          )}
                          {item.text}
                        </span>
                      </div>

                      {/* Attached Responsibility Field Photos (e.g. 3. Cleco Practice) */}
                      {item.photos && item.photos.length > 0 && (
                        <div className="pl-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
                          {item.photos.map((photo, pIdx) => (
                            <button
                              key={photo.src}
                              type="button"
                              onClick={() => onOpenLightbox && onOpenLightbox(item.photos, pIdx)}
                              className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#111111] text-left hover:border-brand-orange/70 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                            >
                              <div className="relative h-48 w-full overflow-hidden">
                                <img
                                  src={photo.src}
                                  alt={photo.caption}
                                  loading="lazy"
                                  className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                                <span className="absolute top-3 right-3 p-2 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white group-hover:bg-brand-orange transition-colors">
                                  <Expand className="w-3.5 h-3.5" />
                                </span>
                                <div className="absolute bottom-3 left-3 right-3">
                                  <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                                    {photo.title}
                                  </p>
                                  <p className="text-xs text-white/90 line-clamp-1 mt-0.5">
                                    {photo.caption}
                                  </p>
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 rounded-2xl bg-brand-orange/10 border-l-4 border-brand-orange p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-brand-orange mb-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>Key Project Highlight</span>
                  </div>
                  <p className="text-base md:text-lg font-medium text-white leading-relaxed">
                    {exp.keyProject}
                  </p>

                  {/* Key Project Photos (4.1 & 4.2 Weber FDS) */}
                  {exp.keyProjectPhotos && exp.keyProjectPhotos.length > 0 && (
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {exp.keyProjectPhotos.map((photo, pIdx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() =>
                            onOpenLightbox && onOpenLightbox(exp.keyProjectPhotos, pIdx)
                          }
                          className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#111111] text-left hover:border-brand-orange transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                        >
                          <div className="relative h-56 w-full overflow-hidden">
                            <img
                              src={photo.src}
                              alt={photo.caption}
                              loading="lazy"
                              className="w-full h-full object-cover object-[center_22%] group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                            <span className="absolute top-3 right-3 p-2 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white group-hover:bg-brand-orange transition-colors">
                              <Expand className="w-4 h-4" />
                            </span>
                            <div className="absolute bottom-3 left-4 right-4">
                              <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                                {photo.title}
                              </p>
                              <p className="text-xs sm:text-sm text-white/90 line-clamp-2 mt-0.5">
                                {photo.caption}
                              </p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Part 2: Education & Certificates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 rounded-3xl bg-slate-800/50 border border-white/10 p-8 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-brand-orange mb-4">
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white">
                {EDUCATION.institution}
              </h3>
              <p className="mt-3 text-lg font-semibold text-slate-200 leading-snug">
                {EDUCATION.degree}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <MapPin className="w-4 h-4 text-brand-orange" />
                {EDUCATION.location}
              </span>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider">
                  Standing: {EDUCATION.standing}
                </span>
                <span className="px-3 py-1 rounded-full bg-brand-orange/15 text-brand-orange text-xs font-bold uppercase tracking-wider">
                  {EDUCATION.period}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Certificates Grid with Attached Certificate & Practice Images */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-7 rounded-3xl bg-slate-800/50 border border-white/10 p-8"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-brand-orange mb-6">
              <Award className="w-4 h-4" />
              <span>Certifications &amp; Credentials</span>
            </div>

            <div className="space-y-5">
              {CERTIFICATES.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-2xl bg-[#111111]/85 border border-white/10 p-5 hover:border-brand-orange/50 transition-colors duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span className="w-9 h-9 rounded-xl bg-brand-orange/15 border border-brand-orange/35 flex items-center justify-center shrink-0 mt-0.5">
                        <Cpu className="w-4 h-4 text-brand-orange" />
                      </span>
                      <div>
                        <h4 className="text-base md:text-lg font-bold text-white leading-snug">
                          {cert.title}
                        </h4>
                        <p className="text-xs uppercase tracking-widest text-slate-400 mt-1">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                    <span className="self-start sm:self-center px-3 py-1 rounded-full bg-slate-800 text-xs font-bold uppercase tracking-wider text-brand-orange border border-white/10 whitespace-nowrap">
                      {cert.tag}
                    </span>
                  </div>

                  {/* Certificate & Practice Photos (1. PMP, 2. ABB Cert + 2.1 ABB Practice) */}
                  {cert.photos && cert.photos.length > 0 && (
                    <div
                      className={`mt-4 grid gap-3 ${
                        cert.photos.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {cert.photos.map((photo, pIdx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => onOpenLightbox && onOpenLightbox(cert.photos, pIdx)}
                          className="group relative overflow-hidden rounded-xl border border-white/15 bg-black/50 text-left hover:border-brand-orange transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                        >
                          <div className="relative h-44 sm:h-48 w-full overflow-hidden">
                            <img
                              src={photo.src}
                              alt={photo.caption}
                              loading="lazy"
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-[11px] font-bold uppercase tracking-wider text-white group-hover:bg-brand-orange transition-colors">
                              <Expand className="w-3 h-3" />
                              <span>View</span>
                            </span>
                            <p className="absolute bottom-2.5 left-3 right-3 text-xs font-bold uppercase tracking-wider text-white drop-shadow">
                              {photo.title}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Part 3: Skills & Languages Matrix */}
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-10"
          >
            <p className="text-sm md:text-lg font-bold uppercase tracking-[0.3em] text-brand-orange mb-3">
              Capabilities &amp; Toolstack
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight text-white">
              Skills &amp; Languages.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_GROUPS.map((group) => (
              <motion.div
                key={group.category}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="rounded-3xl bg-slate-800/45 border border-white/10 p-7 hover:border-brand-orange/40 transition-colors duration-300"
              >
                <div className="flex items-center gap-2.5 mb-5">
                  <Layers className="w-5 h-5 text-brand-orange" />
                  <h3 className="text-lg md:text-xl font-bold uppercase tracking-wider text-white">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full bg-[#111111] border border-white/15 text-sm font-medium text-slate-200 hover:border-brand-orange hover:text-white transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
