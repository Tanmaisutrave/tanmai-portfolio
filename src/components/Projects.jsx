import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiExternalLink,
  HiChevronDown,
  HiChevronUp,
  HiCheckCircle,
  HiCollection,
  HiPresentationChartBar,
  HiChartBar,
  HiGlobe,
} from 'react-icons/hi';
import { HiMiniSparkles, HiMiniSquares2X2 } from 'react-icons/hi2';
import { FaGithub } from 'react-icons/fa';
import { SiFigma, SiKaggle } from 'react-icons/si';
import projects from '../data/projects';

// ─── Section content ──────────────────────────────────────────────────────────
const SUBTITLE =
  'A collection of full-stack applications, data analytics solutions, and creative projects built through hands-on development, continuous learning, and real-world problem solving.';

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
  hidden: { opacity: 0, y: 36 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

const badgeStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
};

const badgeItem = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.25, ease: 'easeOut' } },
};

const sectionExpand = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: 'auto',
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.22, ease: 'easeIn' },
  },
};

// ─── Card visual themes (default preserves all existing cards verbatim) ────────
const CARD_THEMES = {
  default: {
    topBar: null,
    cardBorder: 'border-border',
    hoverShadow: '0 20px 48px -12px rgba(37,99,235,0.12), 0 6px 20px -4px rgba(15,23,42,0.08)',
    categoryBadge: 'bg-blue-50 border-blue-200 text-accent-blue',
    typeBadge: 'bg-bg-secondary border-border text-text-secondary',
    featuredBadge: 'bg-amber-50 border-amber-200 text-amber-700',
    subtitle: 'text-accent-blue',
    backgroundBox: 'bg-bg-secondary border border-border border-l-4 border-l-accent-blue rounded-xl px-4 py-3',
    backgroundLabel: 'text-accent-blue',
    backgroundBadge: 'bg-blue-50 border border-blue-200 text-accent-blue',
    accordionContainer: 'border-border',
    accordionHeader: 'bg-bg-secondary hover:bg-blue-50 focus:ring-accent-blue',
    accordionTitle: 'text-text-secondary',
    accordionChevron: 'text-text-secondary',
    accordionDivider: 'border-border',
    accordionIcon: 'text-accent-blue',
    techBadge: 'bg-blue-50 border-blue-200 text-accent-blue hover:bg-blue-100',
    buttonFooterDivider: 'border-border',
    buttonPrimary: 'bg-accent-blue text-white hover:bg-blue-700 shadow-sm shadow-blue-200 focus:ring-accent-blue',
    buttonSecondary: 'border-border text-text-secondary bg-background hover:border-accent-blue hover:text-accent-blue hover:bg-blue-50 focus:ring-accent-blue',
    buttonOutline: 'border-2 border-accent-blue text-accent-blue bg-background hover:bg-blue-50 focus:ring-accent-blue',
  },
  wellora: {
    topBar: 'h-1.5 w-full bg-gradient-to-r from-[#3A0F34] via-[#78346E] to-[#EAAA00]',
    cardBorder: 'border-[#D5CBE6]',
    hoverShadow: '0 20px 48px -12px rgba(58, 15, 52, 0.16), 0 6px 20px -4px rgba(234, 170, 0, 0.12)',
    categoryBadge: 'bg-[#F5F2FA] border-[#D5CBE6] text-[#3A0F34]',
    typeBadge: 'bg-[#EFEAF6] border-[#D5CBE6] text-[#491442]',
    featuredBadge: 'bg-[#FFF9E6] border-[#FDE089] text-[#9D6900]',
    subtitle: 'text-[#581D50]',
    backgroundBox: 'bg-[#F5F2FA] border border-[#D5CBE6] border-l-4 border-l-[#EAAA00] rounded-xl px-4 py-3',
    backgroundLabel: 'text-[#3A0F34]',
    backgroundBadge: 'bg-[#FFF9E6] border border-[#FDE089] text-[#9D6900]',
    accordionContainer: 'border-[#D5CBE6]',
    accordionHeader: 'bg-[#F5F2FA] hover:bg-[#EDE0EB] focus:ring-[#581D50]',
    accordionTitle: 'text-[#3A0F34]',
    accordionChevron: 'text-[#581D50]',
    accordionDivider: 'border-[#D5CBE6]',
    accordionIcon: 'text-[#78346E]',
    techBadge: 'bg-[#F5F2FA] border-[#D5CBE6] text-[#3A0F34] hover:bg-[#EDE0EB]',
    buttonFooterDivider: 'border-[#D5CBE6]',
    buttonPrimary: 'bg-[#3A0F34] text-white hover:bg-[#581D50] shadow-sm shadow-[#3A0F34]/20 focus:ring-[#3A0F34]',
    buttonSecondary: 'border-[#D5CBE6] text-[#3A0F34] bg-background hover:border-[#3A0F34] hover:bg-[#F5F2FA] focus:ring-[#3A0F34]',
    buttonOutline: 'border-2 border-[#3A0F34] text-[#3A0F34] bg-background hover:bg-[#F5F2FA] focus:ring-[#3A0F34]',
  },
};

// ─── Tech badge ───────────────────────────────────────────────────────────────
function TechBadge({ label, theme = CARD_THEMES.default }) {
  return (
    <motion.span
      variants={badgeItem}
      whileHover={{ scale: 1.08, y: -2 }}
      transition={{ type: 'spring', stiffness: 340, damping: 18 }}
      className={`inline-block px-3 py-1 rounded-full border font-body text-xs font-medium
                 transition-colors duration-200 cursor-default select-none ${theme.techBadge}`}
    >
      {label}
    </motion.span>
  );
}

// ─── Collapsible accordion section ───────────────────────────────────────────
// Generic – works for Key Features, Database Design, Backend, Frontend, etc.
function AccordionSection({ section, projectId, theme = CARD_THEMES.default }) {
  const [open, setOpen] = useState(false);
  const panelId = `${projectId}-${section.id}`;

  return (
    <div className={`border ${theme.accordionContainer} rounded-xl overflow-hidden`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className={`w-full flex items-center justify-between px-4 py-3
                   transition-colors duration-200
                   focus:outline-none focus:ring-2 focus:ring-inset ${theme.accordionHeader}`}
      >
        <span className={`font-body text-xs font-semibold uppercase tracking-wider ${theme.accordionTitle}`}>
          {section.label}
        </span>
        <span className={`flex-shrink-0 ${theme.accordionChevron}`} aria-hidden="true">
          {open ? <HiChevronUp size={16} /> : <HiChevronDown size={16} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            variants={sectionExpand}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden"
          >
            <ul className={`px-4 py-3 space-y-2 border-t ${theme.accordionDivider}`} role="list">
              {section.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <HiCheckCircle
                    size={14}
                    className={`${theme.accordionIcon} flex-shrink-0 mt-0.5`}
                    aria-hidden="true"
                  />
                  <span className="font-body text-xs text-text-secondary leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Icon map for project buttons ────────────────────────────────────────────
const BUTTON_ICON_MAP = {
  external:     HiExternalLink,
  github:       FaGithub,
  figma:        SiFigma,
  dashboard:    HiChartBar,
  presentation: HiPresentationChartBar,
  globe:        HiGlobe,
  kaggle:       SiKaggle,
};

// ─── Project action button ────────────────────────────────────────────────────
function ProjectButton({ href, label, icon, variant, projectTitle, theme = CARD_THEMES.default }) {
  const Icon = BUTTON_ICON_MAP[icon] || HiExternalLink;

  const base = `inline-flex items-center gap-2 px-4 py-2 rounded-xl
                font-body text-sm font-medium transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-offset-2`;

  const disabled = 'border border-border text-text-secondary/40 bg-bg-secondary cursor-not-allowed opacity-60';

  const variantClass = variant === 'primary' ? theme.buttonPrimary
                     : variant === 'outline'  ? theme.buttonOutline
                     : `border ${theme.buttonSecondary}`;

  if (!href) {
    return (
      <span
        className={`${base} ${disabled}`}
        aria-disabled="true"
        role="button"
        tabIndex={-1}
        title="Coming Soon"
      >
        <Icon size={15} aria-hidden="true" />
        {label}
        <span className="font-body text-[10px] opacity-70">(Coming Soon)</span>
      </span>
    );
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}${projectTitle ? ` – ${projectTitle}` : ''} – opens in new tab`}
      whileHover={{ scale: 1.04, y: -1 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variantClass}`}
    >
      <Icon size={15} aria-hidden="true" />
      {label}
    </motion.a>
  );
}

// ─── Single project card ──────────────────────────────────────────────────────
function ProjectCard({ project, index, categoryLabel }) {
  const theme = CARD_THEMES[project.brandTheme] || CARD_THEMES.default;

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      whileHover={{
        y: -6,
        boxShadow: theme.hoverShadow,
      }}
      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
      className={`bg-card border ${theme.cardBorder} rounded-[20px] overflow-hidden shadow-sm flex flex-col`}
      aria-label={project.title}
    >
      {theme.topBar && <div className={theme.topBar} aria-hidden="true" />}

      <div className="flex flex-col flex-1 p-6 gap-4">

        {/* ── Badge row: category + type + featured ── */}
        <div className="flex flex-wrap gap-2">
          {/* Category */}
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border
                           font-body text-[11px] font-semibold ${theme.categoryBadge}`}>
            <HiMiniSquares2X2 size={11} aria-hidden="true" />
            {categoryLabel}
          </span>

          {/* Type */}
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border
                           font-body text-[11px] font-medium ${theme.typeBadge}`}>
            {project.type}
          </span>

          {/* Additional Badges – if provided */}
          {project.extraBadges?.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                         bg-bg-secondary border border-border
                         font-body text-[11px] font-medium text-text-secondary"
            >
              {badge}
            </span>
          ))}

          {/* Featured badge – only shown when project.featured is true */}
          {project.featured && (
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border
                             font-body text-[11px] font-semibold ${theme.featuredBadge}`}>
              <HiMiniSparkles size={11} aria-hidden="true" />
              {project.featuredLabel || 'Featured Project'}
            </span>
          )}
        </div>

        {/* ── Title ── */}
        <h3 className="font-heading font-bold text-xl text-text-primary leading-snug">
          {project.title}
        </h3>

        {/* ── Subtitle – only rendered when present ── */}
        {project.subtitle && (
          <p className={`font-body text-sm font-semibold -mt-1 ${theme.subtitle}`}>
            {project.subtitle}
          </p>
        )}

        {/* ── Description ── */}
        <p className="font-body text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>

        {/* ── Project Background callout – only rendered when present ── */}
        {project.background && (
          <div className={theme.backgroundBox}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span className={`font-body text-[11px] font-bold uppercase tracking-wider ${theme.backgroundLabel}`}>
                {project.background.label}
              </span>
              {project.background.badge && (
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-body text-[10px] font-semibold ${theme.backgroundBadge}`}>
                  {project.background.badge}
                </span>
              )}
            </div>
            <p className="font-body text-xs leading-relaxed text-text-secondary">
              {project.background.text}
            </p>
          </div>
        )}

        {/* ── Accordion sections (Key Features, Database Design, etc.) ── */}
        {project.sections?.length > 0 && (
          <div className="flex flex-col gap-2">
            {project.sections.map((section) => (
              <AccordionSection
                key={section.id}
                section={section}
                projectId={project.id}
                theme={theme}
              />
            ))}
          </div>
        )}

        {/* ── Tech badges ── */}
        <motion.div
          variants={badgeStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-wrap gap-2"
        >
          {project.techStack.map((tech) => (
            <TechBadge key={tech} label={tech} theme={theme} />
          ))}
        </motion.div>

        {/* ── Buttons – driven entirely by the project's buttons array ── */}
        {project.buttons?.length > 0 && (
          <div className={`mt-auto pt-4 border-t ${theme.buttonFooterDivider} flex flex-wrap gap-3`}>
            {project.buttons.map((btn) => (
              <ProjectButton
                key={btn.id}
                href={btn.href}
                label={btn.label}
                icon={btn.icon}
                variant={btn.variant}
                projectTitle={project.title}
                theme={theme}
              />
            ))}
          </div>
        )}

      </div>
    </motion.article>
  );
}

// ─── Category section ─────────────────────────────────────────────────────────
function CategorySection({ category, categoryDescription, items, catIndex }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={catIndex * 0.1}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className="mb-16 last:mb-0"
    >
      {/* Category header */}
      <div className="flex items-start gap-4 mb-8">
        <div
          className="w-10 h-10 rounded-xl bg-accent-blue flex items-center justify-center flex-shrink-0 mt-0.5"
          aria-hidden="true"
        >
          <HiCollection size={18} className="text-white" />
        </div>
        <div>
          <h3 className="font-heading font-bold text-xl text-text-primary">
            {category}
          </h3>
          <p className="font-body text-sm text-text-secondary mt-1 leading-relaxed max-w-2xl">
            {categoryDescription}
          </p>
        </div>
      </div>

      {/* Project cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {items.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            categoryLabel={category}
          />
        ))}
      </div>
    </motion.div>
  );
}

// ─── Projects Section ─────────────────────────────────────────────────────────
export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-24 bg-background"
    >
      <div className="max-w-container mx-auto px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-14"
        >
          <p className="font-body text-sm font-semibold text-accent-blue uppercase tracking-widest mb-2">
            Work & Builds
          </p>
          <h2
            id="projects-heading"
            className="font-heading text-3xl sm:text-4xl font-bold text-text-primary mb-4"
          >
            Projects
          </h2>
          <div className="w-12 h-1 bg-accent-blue rounded-full mb-5" aria-hidden="true" />
          <p className="font-body text-base text-text-secondary max-w-2xl leading-relaxed">
            {SUBTITLE}
          </p>
        </motion.div>

        {/* Categories */}
        {projects.map((cat, i) => (
          <CategorySection
            key={cat.id}
            category={cat.category}
            categoryDescription={cat.categoryDescription}
            items={cat.items}
            catIndex={i}
          />
        ))}

      </div>
    </section>
  );
}
