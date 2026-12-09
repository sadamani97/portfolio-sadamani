import { useState } from 'react';
import {
  Cloud,
  Database,
  Layout,
  Minus,
  Plus,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { TECH_STACK_DATA } from '../../data/portfolioData';
import styles from './TechStackGrid.module.css';

const CATEGORY_ICONS: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Server,
  databases: Database,
  devops: Cloud,
  ai: Sparkles,
  tools: Wrench,
};

export default function TechStackGrid() {
  const [expandedId, setExpandedId] = useState<string | null>('frontend');

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>THE TOOLKIT</span>
          <h2 className={styles.title}>
            MY TECH STACK<span className={styles.dot}>.</span>
          </h2>
          <p className={styles.subtitle}>
            Production-tested technologies across frontend, backend, databases, and CI/CD.
          </p>
        </div>

        <div className={styles.bento}>
          {TECH_STACK_DATA.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Layout;
            const isOpen = expandedId === category.id;

            return (
              <article key={category.id} className={styles.card}>
                <div className={styles.cardTop}>
                  <div className={styles.cardTitleGroup}>
                    <span className={styles.iconBadge}>
                      <Icon size={18} />
                    </span>
                    <h3 className={styles.cardTitle}>{category.title}</h3>
                  </div>

                  <button
                    type="button"
                    className={styles.toggleBtn}
                    onClick={() => toggleExpand(category.id)}
                    aria-expanded={isOpen}
                    aria-label={`Toggle ${category.title} details`}
                  >
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </button>
                </div>

                {isOpen && (
                  <p className={styles.expandedCaption}>{category.subtitle}.</p>
                )}

                <div className={styles.chips}>
                  {category.skills.map((skill) => (
                    <span key={skill} className={styles.chip}>
                      {skill}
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
