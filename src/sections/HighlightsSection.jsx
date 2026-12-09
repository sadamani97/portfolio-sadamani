import { Star } from 'lucide-react';
import styles from './HighlightsSection.module.css';

const TOP_ITEMS = [
  {
    code: 'RB',
    title: 'Remitbee Full Stack Intern',
    desc: 'Delivered Rate Monitor and Stock Flow Inventory apps with Next.js, TypeScript, Express.js, and MySQL.',
  },
  {
    code: 'JS',
    title: 'Full Stack JavaScript',
    desc: 'LinkedIn Learning certified in end-to-end JavaScript architecture, APIs, and modern web patterns.',
  },
  {
    code: 'RE',
    title: 'React.js Certification',
    desc: 'Scaler certified in component architecture, Hooks, state management, and responsive SPA design.',
  },
  {
    code: 'ND',
    title: 'Node.js Certification',
    desc: 'Scaler certified in scalable server-side JavaScript, Express.js routing, and RESTful APIs.',
  },
];

const BOTTOM_ITEMS = [
  {
    code: 'TC',
    title: 'TCS iON Career Edge',
    desc: 'Certified in software engineering readiness, communication, and enterprise problem-solving.',
  },
  {
    code: 'AI',
    title: 'ChatGPT for Everyone',
    desc: 'GUVI certified in prompt engineering and AI-augmented software development workflows.',
  },
  {
    code: 'DB',
    title: 'TiDB Cloud & Sequelize',
    desc: 'Production deployment of relational MySQL schemas, foreign-key integrity, and cloud persistence.',
  },
  {
    code: 'CI',
    title: 'Docker, K8s & Jenkins',
    desc: 'Containerized deployment pipelines and automated CI/CD workflows for production web apps.',
  },
];

function MarqueeCard({ item }) {
  return (
    <article className={styles.card}>
      <div className={`blob ${styles.cardBlob}`} aria-hidden="true" />
      <div className={styles.cardHeader}>
        <span className={styles.badgeCircle}>{item.code}</span>
        <div className={styles.stars} aria-label="Verified highlight">
          {[0, 1, 2, 3, 4].map((n) => (
            <Star key={n} size={14} fill="currentColor" />
          ))}
        </div>
      </div>
      <h3 className={styles.cardTitle}>{item.title}</h3>
      <p className={styles.cardDesc}>{item.desc}</p>
    </article>
  );
}

export default function HighlightsSection() {
  return (
    <section className={`section ${styles.highlights}`}>
      <h2 className="section__title">
        Certifications &amp;
        <br />
        <span>Highlights</span>
      </h2>

      <div className={styles.marqueeContainer}>
        <div className={styles.track}>
          {[...TOP_ITEMS, ...TOP_ITEMS].map((item, idx) => (
            <MarqueeCard key={`top-${item.code}-${idx}`} item={item} />
          ))}
        </div>

        <div className={`${styles.track} ${styles.trackReverse}`}>
          {[...BOTTOM_ITEMS, ...BOTTOM_ITEMS].map((item, idx) => (
            <MarqueeCard key={`bot-${item.code}-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
