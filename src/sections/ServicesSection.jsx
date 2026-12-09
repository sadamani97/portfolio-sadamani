import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TECH_STACK } from '../data/portfolioData';
import styles from './ServicesSection.module.css';

const DEV_SKILLS = [
  ...TECH_STACK[0].items,
  ...TECH_STACK[1].items,
  ...TECH_STACK[2].items,
  ...TECH_STACK[3].items,
];

const DEV_TOOLS = [...TECH_STACK[4].items, ...TECH_STACK[5].items];

export default function ServicesSection() {
  const [openCard, setOpenCard] = useState('skills');

  const toggleCard = (id) => {
    setOpenCard((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className={`section ${styles.services}`}>
      <h2 className="section__title">
        What I <span>Offer</span>
      </h2>

      <div className={`container ${styles.servicesContainer}`}>
        <article className={styles.card}>
          <div className={`blob ${styles.blobLeft}`} aria-hidden="true" />
          <div className={`blob ${styles.blobRight}`} aria-hidden="true" />

          <h3 className={styles.cardTitle}>Development Skills</h3>
          <p className={styles.cardDesc}>
            End-to-end full-stack engineering across modern React/Next.js interfaces,
            TypeScript RESTful APIs, relational/NoSQL databases, and containerized CI/CD
            deployments.
          </p>

          <div
            className={`${styles.infoWrapper} ${
              openCard === 'skills' ? styles.infoWrapperOpen : ''
            }`}
          >
            <h4 className={styles.listTitle}>Skills</h4>
            <div className={styles.pillGrid}>
              {DEV_SKILLS.map((skill) => (
                <span key={skill} className={styles.pill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            className={`${styles.servicesButton} ${
              openCard === 'skills' ? styles.servicesButtonRotated : ''
            }`}
            onClick={() => toggleCard('skills')}
            aria-label="Toggle Development Skills"
            aria-expanded={openCard === 'skills'}
          >
            <ChevronDown size={20} />
          </button>
        </article>

        <article className={styles.card}>
          <div className={`blob ${styles.blobLeft}`} aria-hidden="true" />
          <div className={`blob ${styles.blobRight}`} aria-hidden="true" />

          <h3 className={styles.cardTitle}>Development Tools</h3>
          <p className={styles.cardDesc}>
            Modern developer workflow combining Git/GitHub version control, Postman API
            validation, data analytics, and AI-assisted engineering tools for rapid, reliable
            delivery.
          </p>

          <div
            className={`${styles.infoWrapper} ${
              openCard === 'tools' ? styles.infoWrapperOpen : ''
            }`}
          >
            <h4 className={styles.listTitle}>Tools</h4>
            <div className={styles.pillGrid}>
              {DEV_TOOLS.map((tool) => (
                <span key={tool} className={styles.pill}>
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            className={`${styles.servicesButton} ${
              openCard === 'tools' ? styles.servicesButtonRotated : ''
            }`}
            onClick={() => toggleCard('tools')}
            aria-label="Toggle Development Tools"
            aria-expanded={openCard === 'tools'}
          >
            <ChevronDown size={20} />
          </button>
        </article>
      </div>
    </section>
  );
}
