import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { PROJECTS } from '../data/portfolioData';
import styles from './ProjectsSection.module.css';

export default function ProjectsSection() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index];
    if (card) {
      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft,
        behavior: 'smooth',
      });
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % PROJECTS.length;
        const track = trackRef.current;
        if (track && track.children[next]) {
          track.scrollTo({
            left: track.children[next].offsetLeft - track.offsetLeft,
            behavior: 'smooth',
          });
        }
        return next;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const scrollLeft = track.scrollLeft;
    let closest = 0;
    let minDiff = Infinity;

    Array.from(track.children).forEach((child, idx) => {
      const diff = Math.abs(child.offsetLeft - track.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <h2 className="section__title">
        I make Incredible
        <br />
        <span>Projects</span>
      </h2>

      <div className={styles.projectsContainer}>
        <div
          ref={trackRef}
          className={styles.carouselTrack}
          onScroll={handleScroll}
        >
          {PROJECTS.map((project) => (
            <article key={project.id} className={styles.card}>
              <div className={`blob ${styles.cardBlob}`} aria-hidden="true" />

              <div className={styles.cardHeader}>
                <span className={styles.cardNumber}>{project.number}</span>
                <span className={styles.cardCategory}>{project.badge}</span>
              </div>

              <div>
                <h3 className={styles.cardTitle}>{project.title}</h3>
              </div>

              <div>
                <p className={styles.cardSubtitle}>Techstack used</p>
                <p className={styles.cardStack}>{project.stack.join(', ')}</p>
              </div>

              <div className={styles.previewBox}>
                <p className={styles.previewDesc}>{project.description}</p>

                <div className={styles.previewFooter}>
                  <span className={styles.previewBadge}>
                    {project.liveUrl ? 'Live Deployment' : 'Source Repository'}
                  </span>
                  <div className={styles.actionRow}>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub`}
                    >
                      <GitHubIcon size={17} />
                    </a>
                  </div>
                </div>

                <a
                  href={project.liveUrl || project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.projectsButton}
                  aria-label={`Open ${project.title}`}
                >
                  <ArrowUpRight size={20} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.pagination} role="tablist" aria-label="Projects pagination">
          {PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              className={`${styles.dot} ${idx === activeIndex ? styles.dotActive : ''}`}
              onClick={() => scrollToCard(idx)}
              aria-label={`View project ${project.number}`}
              aria-selected={idx === activeIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
