import { ArrowDownRight } from 'lucide-react';
import { EXPERIENCE_DATA } from '../../data/portfolioData';
import styles from './ExperienceTimeline.module.css';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.headerRow}>
          <div>
            <span className={styles.eyebrow}>THE JOURNEY</span>
            <h2 className={styles.title}>
              EXPERIENCE &amp; LEARNING<span className={styles.dot}>.</span>
            </h2>
          </div>
          <p className={styles.subtitle}>
            Industry roles, engineering systems, and certifications.
          </p>
        </div>

        <div className={styles.timeline}>
          <div className={styles.spine} aria-hidden="true" />

          {EXPERIENCE_DATA.map((item, idx) => (
            <article key={item.id} className={styles.row}>
              <span className={styles.badgeNum}>0{idx + 1}</span>
              <span className={styles.period}>{item.period}</span>
              <div>
                <h3 className={styles.role}>{item.role}</h3>
                <p className={styles.company}>{item.company}</p>
              </div>
              <p className={styles.desc}>{item.description}</p>
              <ArrowDownRight size={18} className={styles.arrowIcon} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
