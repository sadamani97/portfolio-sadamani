import {
  Bot,
  Cloud,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { TECH_STACK } from '../data/portfolioData';
import styles from './TechStackSection.module.css';

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  databases: Database,
  devops: Cloud,
  ai: Bot,
  tools: Wrench,
};

export default function TechStackSection() {
  return (
    <section id="stack" className={styles.stack}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>02 / Capabilities</span>
          <h2 className={styles.title}>Technical Stack</h2>
          <p className={styles.subtitle}>
            Production-tested technologies across frontend interfaces, backend APIs,
            databases, cloud infrastructure, and AI-assisted engineering.
          </p>
        </div>

        <div className={styles.grid}>
          {TECH_STACK.map((group) => {
            const Icon = CATEGORY_ICONS[group.id] || Layout;
            return (
              <article key={group.id} className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.iconBox}>
                    <Icon size={19} />
                  </span>
                  <h3 className={styles.cardTitle}>{group.category}</h3>
                </div>
                <div className={styles.badges}>
                  {group.items.map((item) => (
                    <span key={item} className={styles.badge}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
