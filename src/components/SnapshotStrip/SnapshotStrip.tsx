import { CERTIFICATIONS_DATA, EXPERIENCE_DATA, PROJECTS_DATA } from '../../data/portfolioData';
import styles from './SnapshotStrip.module.css';

interface StatItem {
  value: string;
  label: string;
}

const STATS: StatItem[] = [
  {
    value: String(PROJECTS_DATA.length).padStart(2, '0'),
    label: 'FULL-STACK & LIVE PROJECTS',
  },
  {
    value: String(EXPERIENCE_DATA.length).padStart(2, '0'),
    label: 'INDUSTRY ROLES',
  },
  {
    value: String(CERTIFICATIONS_DATA.length).padStart(2, '0'),
    label: 'VERIFIED CERTIFICATIONS',
  },
];

export default function SnapshotStrip() {
  return (
    <section className={styles.snapshot} aria-label="Portfolio snapshot">
      <div className={styles.strip}>
        {STATS.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <span className={styles.value}>
              {stat.value}
              <span className={styles.dot}>.</span>
            </span>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
