import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiAcademicCap,
  HiBadgeCheck,
  HiExternalLink,
  HiLightningBolt,
  HiX,
  HiZoomIn,
} from 'react-icons/hi';
import {
  HiMiniTrophy,
  HiMiniSparkles,
  HiMiniShieldCheck,
} from 'react-icons/hi2';
import { SiAnthropic, SiMongodb } from 'react-icons/si';
import { achievements, certifications } from '../data/certificates';

// ─── Section content ──────────────────────────────────────────────────────────
const SUBTITLE =
  'A collection of professional certifications, technical achievements, and continuous learning experiences that reflect my commitment to expanding my technical expertise and professional skills.';

// ─── Framer Motion variants ───────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.09 },
  }),
};

const badgeStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } },
};

const badgeItem = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.25, ease: 'easeOut' } },
};

// ─── Skill badge pill ─────────────────────────────────────────────────────────
function SkillBadge({ label }) {
  return (
    <motion.span
      variants={badgeItem}
      whileHover={{ scale: 1.07, y: -2 }}
      transition={{ type: 'spring', stiffness: 340, damping: 18 }}
      className="inline-block px-3 py-1 rounded-full
                 bg-bg-secondary border border-border
                 font-body text-xs font-medium text-text-secondary
                 hover:border-accent-blue hover:text-accent-blue hover:bg-blue-50
                 transition-colors duration-200 cursor-default select-none"
    >
      {label}
    </motion.span>
  );
}

// ─── Type badge ───────────────────────────────────────────────────────────────
function TypeBadge({ label, variant = 'default' }) {
  const styles = {
    achievement: 'bg-amber-50 border-amber-200 text-amber-700',
    applied:     'bg-violet-50 border-violet-200 text-violet-700',
    default:     'bg-blue-50 border-blue-200 text-accent-blue',
  };

  const key = label.toLowerCase().includes('achievement') ? 'achievement'
            : label.toLowerCase().includes('applied')     ? 'applied'
            : 'default';

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                      text-[11px] font-semibold font-body border ${styles[key]}`}>
      <HiMiniSparkles size={10} aria-hidden="true" />
      {label}
    </span>
  );
}

// ─── Shared Certificate Lightbox Modal & Preview ──────────────────────────────
function CertificateLightboxModal({ item, badgeLabel = 'Verified Certificate', onClose }) {
  const handleKey = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [handleKey]);

  return (
    <motion.div
      key="cert-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.22 } }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
      aria-label={`${item.title} certificate preview`}
    >
      <motion.div
        key="cert-panel"
        initial={{ opacity: 0, scale: 0.93, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
        exit={{ opacity: 0, scale: 0.95, y: 8, transition: { duration: 0.2 } }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-4 md:p-6"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate preview"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-bg-secondary border border-border
                     flex items-center justify-center text-text-secondary
                     hover:bg-red-50 hover:border-red-200 hover:text-red-500
                     transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent-blue"
        >
          <HiX size={18} aria-hidden="true" />
        </button>

        <div className="overflow-hidden rounded-xl border border-border bg-bg-secondary">
          <img
            src={item.certificateImage}
            alt={`${item.title} certificate`}
            className="w-full h-auto object-contain max-h-[75vh]"
            draggable={false}
          />
        </div>

        <div className="flex items-center justify-between mt-4 gap-4 flex-wrap">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
              <HiMiniShieldCheck size={16} className="text-accent-blue" aria-hidden="true" />
            </div>
            <div>
              <p className="font-heading font-semibold text-sm text-text-primary leading-tight">
                {item.title}
              </p>
              <p className="font-body text-xs text-text-secondary">
                {item.organization}
                {item.organizationSub ? ` · ${item.organizationSub}` : ''}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
                           bg-emerald-50 text-emerald-700 border border-emerald-200 font-body">
            <HiBadgeCheck size={12} aria-hidden="true" />
            {badgeLabel}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CertificateImagePreview({ item, buttonIcon: ButtonIcon = HiBadgeCheck, onOpen }) {
  return (
    <div className="mt-auto pt-4 border-t border-border flex flex-col gap-3">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Preview ${item.title} certificate`}
        className="relative group block w-full rounded-xl overflow-hidden border border-border
                   bg-bg-secondary cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-blue"
      >
        <img
          src={item.certificateImage}
          alt={`${item.title} certificate`}
          className="w-full h-auto max-h-60 object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
          draggable={false}
        />
        <div className="absolute inset-0 bg-text-primary/0 group-hover:bg-text-primary/10
                        transition-colors duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300
                          w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center">
            <HiZoomIn size={18} className="text-text-primary" aria-hidden="true" />
          </div>
        </div>
      </button>

      <div>
        <motion.button
          type="button"
          onClick={onOpen}
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.97 }}
          aria-label={`View Certificate – ${item.title}`}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl
                     bg-accent-blue text-white hover:bg-blue-700 shadow-sm shadow-blue-200
                     font-body text-sm font-medium transition-all duration-200
                     focus:outline-none focus:ring-2 focus:ring-accent-blue focus:ring-offset-2"
        >
          <ButtonIcon size={15} aria-hidden="true" />
          View Certificate
        </motion.button>
      </div>
    </div>
  );
}

// ─── Achievement Card ─────────────────────────────────────────────────────────
function AchievementCard({ item, index }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {item.certificateImage && modalOpen && (
          <CertificateLightboxModal
            item={item}
            badgeLabel="Verified Achievement"
            onClose={() => setModalOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.article
        custom={index}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        whileHover={{
          y: -6,
          boxShadow: '0 20px 48px -12px rgba(245,158,11,0.12), 0 6px 20px -4px rgba(15,23,42,0.08)',
        }}
        transition={{ type: 'spring', stiffness: 240, damping: 22 }}
        className="bg-card border border-border rounded-[20px] p-6 shadow-sm flex flex-col gap-4"
        aria-label={item.title}
      >
        {/* ── Header ── */}
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div
            className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200
                       flex items-center justify-center flex-shrink-0"
            aria-hidden="true"
          >
            <HiMiniTrophy size={22} className="text-amber-600" />
          </div>

          {/* Title block */}
          <div className="flex-1 min-w-0">
            <h3 className="font-heading font-bold text-base text-text-primary leading-snug">
              {item.title}
            </h3>
            <p className="font-body text-sm font-medium text-amber-600 mt-0.5">
              {item.organization}
            </p>
            {item.organizationSub && (
              <p className="font-body text-xs text-text-secondary mt-0.5">
                {item.organizationSub}
              </p>
            )}
            {item.completedDate && (
              <p className="font-body text-xs text-text-secondary mt-0.5">
                {item.completedDate}
              </p>
            )}
          </div>
        </div>

        {/* ── Badges row ── */}
        <div className="flex flex-wrap gap-2">
          <TypeBadge label={item.type} />
          {/* Winner / status badge */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                           bg-amber-50 border border-amber-200
                           text-[11px] font-semibold font-body text-amber-700">
            <HiMiniTrophy size={10} aria-hidden="true" />
            {item.status}
          </span>
          {/* Verified badge */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                           bg-emerald-50 border border-emerald-200
                           text-[11px] font-semibold font-body text-emerald-700">
            <HiMiniShieldCheck size={10} aria-hidden="true" />
            Verified
          </span>
        </div>

        {/* ── Divider ── */}
        <div className="w-full h-px bg-border" aria-hidden="true" />

        {/* ── Description ── */}
        <p className="font-body text-sm leading-relaxed text-text-secondary">
          {item.description}
        </p>

        {/* ── Skills ── */}
        <div>
          <p className="font-body text-[10px] font-semibold text-text-secondary uppercase tracking-wider mb-2">
            Skills Demonstrated
          </p>
          <motion.div
            variants={badgeStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {item.skills.map((s) => (
              <SkillBadge key={s} label={s} />
            ))}
          </motion.div>
        </div>

        {/* ── Certificate preview & modal trigger ── */}
        {item.certificateImage && (
          <CertificateImagePreview
            item={item}
            buttonIcon={HiMiniTrophy}
            onOpen={() => setModalOpen(true)}
          />
        )}
      </motion.article>
    </>
  );
}

const ORG_ICON_MAP = {
  anthropic: SiAnthropic,
  mongodb: SiMongodb,
  servicenow: HiLightningBolt,
};

// ─── Certification Card ───────────────────────────────────────────────────────
function CertificationCard({ item, index }) {
  const [modalOpen, setModalOpen] = useState(false);
  const OrgIcon = ORG_ICON_MAP[item.icon] || HiAcademicCap;
  const hasFooter = Boolean(item.credentialUrl || item.certificateImage);

  return (
    <>
      <AnimatePresence>
        {item.certificateImage && modalOpen && (
          <CertificateLightboxModal
            item={item}
            badgeLabel="Verified Certificate"
            onClose={() => setModalOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.article
        custom={index}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        whileHover={{
          y: -6,
          boxShadow: '0 20px 48px -12px rgba(37,99,235,0.10), 0 6px 20px -4px rgba(15,23,42,0.08)',
        }}
        transition={{ type: 'spring', stiffness: 240, damping: 22 }}
        className="bg-card border border-border rounded-[20px] p-6 shadow-sm flex flex-col gap-4"
        aria-label={item.title}
      >
        {/* ── Header ── */}
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div
            className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100
                       flex items-center justify-center flex-shrink-0"
            aria-hidden="true"
          >
            <OrgIcon size={22} className="text-accent-blue" />
          </div>

          {/* Title block */}
          <div className="flex-1 min-w-0">
            <h3 className="font-heading font-bold text-base text-text-primary leading-snug">
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="font-body text-xs font-semibold text-accent-blue mt-0.5">
                {item.subtitle}
              </p>
            )}
            <p className="font-body text-sm font-medium text-text-secondary mt-0.5">
              {item.organization}
            </p>
            {item.completedDate && (
              <p className="font-body text-xs text-text-secondary mt-0.5">
                {item.completedDate}
              </p>
            )}
          </div>
        </div>

        {/* ── Badges row ── */}
        <div className="flex flex-wrap gap-2">
          <TypeBadge label={item.type} />
          {/* Completed badge */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                           bg-emerald-50 border border-emerald-200
                           text-[11px] font-semibold font-body text-emerald-700">
            <HiBadgeCheck size={10} aria-hidden="true" />
            Completed
          </span>
          {/* Verified badge */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                           bg-slate-50 border border-slate-200
                           text-[11px] font-semibold font-body text-slate-600">
            <HiMiniShieldCheck size={10} aria-hidden="true" />
            Verified
          </span>
        </div>

        {/* ── Divider ── */}
        <div className="w-full h-px bg-border" aria-hidden="true" />

        {/* ── Description ── */}
        <p className="font-body text-sm leading-relaxed text-text-secondary">
          {item.description}
        </p>

        {/* ── Skills ── */}
        <div className={hasFooter ? '' : 'mt-auto'}>
          <p className="font-body text-[10px] font-semibold text-text-secondary uppercase tracking-wider mb-2">
            Skills
          </p>
          <motion.div
            variants={badgeStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {item.skills.map((s) => (
              <SkillBadge key={s} label={s} />
            ))}
          </motion.div>
        </div>

        {/* ── Certificate preview modal (when certificateImage is present) ── */}
        {item.certificateImage && (
          <CertificateImagePreview
            item={item}
            buttonIcon={HiBadgeCheck}
            onOpen={() => setModalOpen(true)}
          />
        )}

        {/* ── Credential link – rendered when credentialUrl is present ── */}
        {item.credentialUrl && (
          <div className="mt-auto pt-4 border-t border-border flex flex-wrap gap-3">
            {item.credentialAvailable === false ? (
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl
                           border border-border text-text-secondary/50 bg-bg-secondary
                           font-body text-sm font-medium cursor-not-allowed opacity-70"
                aria-disabled="true"
                role="button"
                tabIndex={-1}
                title={`Place certificate PDF at public${item.credentialUrl}`}
              >
                <HiExternalLink size={15} aria-hidden="true" />
                View Certificate
                <span className="font-body text-[10px] opacity-80">(PDF Pending)</span>
              </span>
            ) : (
              <motion.a
                href={item.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View Certificate – ${item.title} – opens in new tab`}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl
                           bg-accent-blue text-white hover:bg-blue-700 shadow-sm shadow-blue-200
                           font-body text-sm font-medium transition-all duration-200
                           focus:outline-none focus:ring-2 focus:ring-accent-blue focus:ring-offset-2"
              >
                <HiExternalLink size={15} aria-hidden="true" />
                View Certificate
              </motion.a>
            )}
          </div>
        )}
      </motion.article>
    </>
  );
}

// ─── Section group header ─────────────────────────────────────────────────────
function GroupHeader({ emoji, title, count }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span className="text-2xl" role="img" aria-label={title}>
        {emoji}
      </span>
      <div>
        <h3 className="font-heading font-bold text-xl text-text-primary">
          {title}
        </h3>
      </div>
      <span className="ml-auto font-body text-xs font-semibold text-text-secondary
                       bg-bg-secondary border border-border px-2.5 py-1 rounded-full">
        {count} {count === 1 ? 'item' : 'items'}
      </span>
    </div>
  );
}

// ─── Certificates Section ─────────────────────────────────────────────────────
export default function Certificates() {
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="py-24 bg-bg-secondary"
    >
      <div className="max-w-container mx-auto px-6 lg:px-8">

        {/* ── Section Header ── */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-14"
        >
          <p className="font-body text-sm font-semibold text-accent-blue uppercase tracking-widest mb-2">
            Credentials & Recognition
          </p>
          <h2
            id="certificates-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-4"
          >
            Certifications & Achievements
          </h2>
          <div className="w-12 h-1 bg-accent-blue rounded-full mb-5" aria-hidden="true" />
          <p className="font-body text-base text-text-secondary max-w-2xl leading-relaxed">
            {SUBTITLE}
          </p>
        </motion.div>

        {/* ── Achievements ── */}
        {achievements.length > 0 && (
          <motion.div
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mb-14"
          >
            <GroupHeader emoji="🏆" title="Achievements" count={achievements.length} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {achievements.map((item, i) => (
                <AchievementCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Divider between groups ── */}
        {achievements.length > 0 && certifications.length > 0 && (
          <div className="w-full h-px bg-border mb-14" aria-hidden="true" />
        )}

        {/* ── Professional Certifications ── */}
        {certifications.length > 0 && (
          <motion.div
            variants={fadeUp}
            custom={0.15}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <GroupHeader emoji="📜" title="Professional Certifications" count={certifications.length} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {certifications.map((item, i) => (
                <CertificationCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
