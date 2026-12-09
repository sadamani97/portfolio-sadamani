import { useState } from 'react';
import { ArrowUpRight, Asterisk, Code2, X } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/portfolioData';
import type { ProjectItem } from '../../types/portfolio';
import styles from './ProjectShowcase.module.css';

const FEATURED_HIGHLIGHTS: string[] = [
  'Vendor Procurement Flows',
  'Real-Time Stock Alerts',
  'Purchase & Sales Invoices',
  'Type-Safe Express APIs',
  'Normalized MySQL Schema',
  'TiDB Cloud Deployment',
];

export default function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featured = PROJECTS_DATA[0];
  const moreProjects = PROJECTS_DATA.slice(1);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    card.style.setProperty('--tilt-x', `${(-(py - 0.5) * 6).toFixed(2)}deg`);
    card.style.setProperty('--tilt-y', `${((px - 0.5) * 6).toFixed(2)}deg`);
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--tilt-x', '0deg');
    e.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <section id="work" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.headerRow}>
          <div>
            <span className={styles.eyebrow}>THE PORTFOLIO</span>
            <h2 className={styles.title}>
              SELECTED PROJECTS<span className={styles.dot}>.</span>
            </h2>
          </div>
          <p className={styles.subtitle}>
            Full-stack web applications, RESTful APIs, and production-deployed platforms.
          </p>
        </div>

        {featured && (
          <article className={styles.featuredCard}>
            <div className={styles.devicePanel}>
              <button
                type="button"
                className={styles.featuredPreviewFrame}
                onClick={() => setSelectedProject(featured)}
                aria-label={`Preview ${featured.title}`}
              >
                <div className={styles.browserBar} aria-hidden="true">
                  <span className={styles.browserDot} />
                  <span className={styles.browserDot} />
                  <span className={styles.browserDot} />
                  <span className={styles.browserUrl}>stock-flow.vercel.app</span>
                </div>
                <img
                  src={featured.previewImage}
                  alt={`${featured.title} preview`}
                  className={styles.featuredPreviewImg}
                />
              </button>
            </div>

            <div className={styles.featuredBody}>
              <span className={styles.featuredTag}>
                <Asterisk size={14} />
                <span>REMITBEE · PRODUCTION INVENTORY SYSTEM</span>
              </span>

              <div>
                <h3 className={styles.featuredTitle}>
                  STOCK FLOW<span className={styles.dot}>.</span>
                </h3>
                <p className={styles.featuredSub}>{featured.description}</p>
              </div>

              <div className={styles.techRow}>
                {featured.techStack.map((tech) => (
                  <span key={tech} className={styles.techPill}>
                    {tech}
                  </span>
                ))}
              </div>

              <ul className={styles.featureList}>
                {FEATURED_HIGHLIGHTS.map((item) => (
                  <li key={item} className={styles.featureItem}>
                    <span className={styles.featurePlus}>+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={styles.viewBtn}
                onClick={() => setSelectedProject(featured)}
              >
                <span>View project</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </article>
        )}

        <div className={styles.moreHeader}>
          <h3 className={styles.moreTitle}>
            MORE PROJECTS<span className={styles.dot}>.</span>
          </h3>
        </div>

        <div className={styles.grid}>
          {moreProjects.map((project) => (
            <article
              key={project.id}
              className={styles.card}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
            >
              <button
                type="button"
                className={styles.cardPreview}
                onClick={() => setSelectedProject(project)}
                aria-label={`Open ${project.title} preview`}
              >
                <img
                  src={project.previewImage}
                  alt={`${project.title} preview`}
                  className={styles.cardImg}
                  loading="lazy"
                />
              </button>
              <span className={styles.cardIndex}>
                {project.category.toUpperCase()}
              </span>
              <h4 className={styles.cardTitle}>{project.title}</h4>
              <p className={styles.cardDesc}>{project.description}</p>

              <div className={styles.cardFooter}>
                <span className={styles.cardStack}>
                  {project.techStack.slice(0, 3).join(' · ')}
                </span>
                <button
                  type="button"
                  className={styles.circleBtn}
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Open ${project.title} case study`}
                >
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalTop}>
              <span className={styles.eyebrow}>
                CASE STUDY / {selectedProject.category.toUpperCase()}
              </span>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
            </div>

            <h3 className={styles.featuredTitle}>{selectedProject.title}</h3>
            <p className={styles.featuredSub}>{selectedProject.description}</p>

            <div className={styles.modalPreview}>
              <img
                src={selectedProject.previewImage}
                alt={`${selectedProject.title} preview`}
                className={styles.modalImg}
              />
            </div>

            <div className={styles.techRow}>
              {selectedProject.techStack.map((tech) => (
                <span key={tech} className={styles.techPill}>
                  {tech}
                </span>
              ))}
            </div>

            <div className={styles.modalActions}>
              <div className={styles.techRow}>
                {selectedProject.liveDemoUrl && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.viewBtn}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
                <a
                  href={selectedProject.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.techPill}
                >
                  <Code2 size={14} /> Source Code
                </a>
              </div>

              <button
                type="button"
                className={styles.returnBtn}
                onClick={() => setSelectedProject(null)}
              >
                &larr; Return to selected work
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
