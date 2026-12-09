import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import Lenis from 'lenis';
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Globe,
  Mail,
  Pause,
  Play,
  Terminal,
} from 'lucide-react';
import AboutSection from './components/AboutSection/AboutSection';
import AmbientDepthField from './components/AmbientDepthField/AmbientDepthField';
import ContactFooter from './components/ContactFooter/ContactFooter';
import ExperienceTimeline from './components/ExperienceTimeline/ExperienceTimeline';
import HeroAsciiCanvas from './components/HeroAsciiCanvas/HeroAsciiCanvas';
import Navbar from './components/Navbar/Navbar';
import Preloader from './components/Preloader/Preloader';
import ProjectShowcase from './components/ProjectShowcase/ProjectShowcase';
import ServicesSection from './components/ServicesSection/ServicesSection';
import SnapshotStrip from './components/SnapshotStrip/SnapshotStrip';
import TechStackGrid from './components/TechStackGrid/TechStackGrid';
import { PROFILE_DATA, PROJECTS_DATA } from './data/portfolioData';
import styles from './App.module.css';

const ROLE_PILLS: string[] = [
  'FULL-STACK DEVELOPER',
  'REACT & NEXT.JS',
  'TYPESCRIPT',
  'NODE & EXPRESS',
  'MYSQL & MONGODB',
  'DOCKER & CI/CD',
];

export default function App() {
  const [loaded, setLoaded] = useState<boolean>(false);
  const [bgPaused, setBgPaused] = useState<boolean>(false);
  const heroTextRef = useRef<HTMLDivElement | null>(null);

  const preloadAssets = useMemo<string[]>(
    () => [
      PROFILE_DATA.avatarAsset,
      PROFILE_DATA.photoAsset,
      ...PROJECTS_DATA.map((p) => p.previewImage),
    ],
    []
  );

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId: number | null = null;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setLoaded(true);
    if (!heroTextRef.current) return;

    const lines = heroTextRef.current.querySelectorAll<HTMLElement>('[data-hero-line]');
    gsap.fromTo(
      lines,
      { yPercent: 40, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      }
    );
  }, []);

  return (
    <>
      <Preloader assets={preloadAssets} onComplete={handlePreloaderComplete} />
      <AmbientDepthField visible={loaded} paused={bgPaused} />
      <Navbar />

      <main>
        <section id="hero" className={styles.hero}>
          <div className={styles.heroContainer}>
            <div ref={heroTextRef} className={styles.heroText}>
              <div className={styles.lineMask}>
                <span data-hero-line className={styles.eyebrow}>
                  <span className={styles.pulseDot} aria-hidden="true" />
                  <span>CHENNAI, INDIA · OPEN TO FULL-STACK ROLES</span>
                </span>
              </div>

              <div className={styles.lineMask}>
                <div data-hero-line className={styles.nameRow}>
                  <h1 className={styles.heroName}>
                    SADAMANI<span className={styles.dot}>.</span>
                  </h1>
                  <span className={styles.devBadge}>DEV</span>
                </div>
              </div>

              <div className={styles.lineMask}>
                <p data-hero-line className={styles.heroTagline}>
                  Building digital experiences that matter.{' '}
                  <span className={styles.taglineAccent}>Design. Develop. Innovate.</span>
                </p>
              </div>

              <div className={styles.lineMask}>
                <p data-hero-line className={styles.heroSummary}>
                  {PROFILE_DATA.summary}
                </p>
              </div>

              <div className={styles.lineMask}>
                <div data-hero-line className={styles.rolePills}>
                  {ROLE_PILLS.map((pill) => (
                    <span key={pill} className={styles.rolePill}>
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.lineMask}>
                <div data-hero-line className={styles.ctaRow}>
                  <a href="#work" className={styles.primaryBtn}>
                    <span>EXPLORE MY WORK</span>
                    <ArrowUpRight size={16} />
                  </a>

                  <div className={styles.findMeRow}>
                    <span className={styles.findLabel}>FIND ME</span>
                    <a
                      href={PROFILE_DATA.socials[0]?.href ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialCircle}
                      aria-label="GitHub"
                    >
                      <Terminal size={15} />
                    </a>
                    <a
                      href={PROFILE_DATA.socials[1]?.href ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialCircle}
                      aria-label="LinkedIn"
                    >
                      <Briefcase size={15} />
                    </a>
                    <a
                      href={PROFILE_DATA.socials[2]?.href ?? '#'}
                      className={styles.socialCircle}
                      aria-label="Email"
                    >
                      <Mail size={15} />
                    </a>
                    <a
                      href={PROFILE_DATA.socials[3]?.href ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialCircle}
                      aria-label="Portfolio"
                    >
                      <Globe size={15} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <HeroAsciiCanvas entranceActive={loaded} />
          </div>

          <div className={styles.heroBottom}>
            <span>
              <ArrowDown size={12} /> SCROLL TO EXPLORE
            </span>
            <button
              type="button"
              className={styles.pauseBtn}
              onClick={() => setBgPaused((prev) => !prev)}
            >
              {bgPaused ? <Play size={12} /> : <Pause size={12} />}
              <span>{bgPaused ? 'RESUME BACKGROUND' : 'PAUSE BACKGROUND'}</span>
            </button>
            <span>REACT · NEXT.JS · NODE.JS · TYPESCRIPT</span>
          </div>
        </section>

        <SnapshotStrip />
        <ProjectShowcase />
        <AboutSection />
        <ServicesSection />
        <TechStackGrid />
        <ExperienceTimeline />
      </main>

      <ContactFooter />
    </>
  );
}
