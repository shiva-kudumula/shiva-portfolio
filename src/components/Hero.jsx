import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, FileText, FolderKanban, Mail } from 'lucide-react';
import { personal } from '../data/personal';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  const item = {
    hidden: reduceMotion ? false : { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
      aria-labelledby="hero-heading"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute -left-24 bottom-20 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" aria-hidden="true" />

      <div className="container-main relative z-10 py-16 lg:py-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          <motion.p
            variants={item}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/50 px-4 py-1.5 text-sm text-muted backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            {personal.location}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={item}
            className="text-4xl font-bold leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl"
          >
            {personal.name.toUpperCase()}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 text-lg font-medium text-accent sm:text-xl"
          >
            {personal.headline}
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {personal.intro}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary inline-flex items-center gap-2">
              <FolderKanban size={18} aria-hidden="true" />
              View My Projects
            </a>
            <a
              href={personal.resume.view}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              <FileText size={18} aria-hidden="true" />
              View Resume
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex items-center gap-4">
            <span className="text-sm text-muted">Connect</span>
            <div className="flex gap-3">
              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub profile"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="icon-btn"
                aria-label="Send email"
              >
                <Mail size={18} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted transition-colors hover:text-accent"
            aria-label="Scroll to about section"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown size={18} className="motion-reduce:animate-none animate-bounce" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-0 right-8 hidden w-72 rounded-xl border border-border/50 bg-card/40 p-4 font-mono text-xs text-muted backdrop-blur-sm lg:block" aria-hidden="true">
        <p className="text-accent">$ whoami</p>
        <p className="mt-1">full-stack developer</p>
        <p className="mt-3 text-accent">$ stack --list</p>
        <p className="mt-1">React · Node · MongoDB</p>
        <p className="mt-3 text-accent">$ status</p>
        <p className="mt-1">building practical projects</p>
      </div>
    </section>
  );
}
