import { useState } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../data/portfolioData';
import styles from './WorkSection.module.css';

export default function WorkSection() {
  const [activeTab, setActiveTab] = useState('experience');

  return (
    <section id="work" className={`section ${styles.work}`}>
      <h2 className="section__title">
        <span>My Work</span>
        <br />
        Experience
      </h2>

      <div className="container">
        <div className={styles.workTabs} role="tablist" aria-label="Experience and Education">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'experience'}
            className={`${styles.tabBtn} ${
              activeTab === 'experience' ? styles.tabBtnActive : ''
            }`}
            onClick={() => setActiveTab('experience')}
          >
            <Briefcase size={16} />
            <span>Experience</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'education'}
            className={`${styles.tabBtn} ${
              activeTab === 'education' ? styles.tabBtnActive : ''
            }`}
            onClick={() => setActiveTab('education')}
          >
            <GraduationCap size={16} />
            <span>Education</span>
          </button>
        </div>

        <div className={styles.workContent}>
          <div className={styles.workLine} aria-hidden="true" />

          {activeTab === 'experience' ? (
            EXPERIENCE.map((item) => (
              <article key={item.id} className={styles.workCard}>
                <div className={styles.workData}>
                  <h3 className={styles.workTitle}>{item.role}</h3>
                  <span className={styles.workSubtitle}>
                    {item.company}
                    {item.location ? ` • ${item.location}` : ''}
                  </span>
                  <span className={styles.workYear}>{item.period}</span>
                </div>
                <p className={styles.workDesc}>{item.highlights.join(' ')}</p>
              </article>
            ))
          ) : (
            <>
              <article className={styles.workCard}>
                <div className={styles.workData}>
                  <h3 className={styles.workTitle}>{EDUCATION.degree}</h3>
                  <span className={styles.workSubtitle}>{EDUCATION.institution}</span>
                  <span className={styles.workYear}>{EDUCATION.period}</span>
                </div>
                <p className={styles.workDesc}>
                  Completed technical diploma in Electrical and Electronics Engineering,
                  building a strong foundation in industrial systems, precision instrumentation,
                  and analytical troubleshooting.
                </p>
              </article>

              <article className={styles.workCard}>
                <div className={styles.workData}>
                  <h3 className={styles.workTitle}>Industry Certifications</h3>
                  <span className={styles.workSubtitle}>
                    LinkedIn • Scaler • TCS iON • GUVI
                  </span>
                  <span className={styles.workYear}>Verified Credentials</span>
                </div>
                <p className={styles.workDesc}>{CERTIFICATIONS.join(' • ')}</p>
              </article>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
