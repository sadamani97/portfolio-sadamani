import {
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  PROFILE_DATA,
} from '../../data/portfolioData';
import styles from './AboutSection.module.css';

export default function AboutSection() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.left}>
          <span className={styles.eyebrow}>ABOUT ME</span>
          <h2 className={styles.title}>
            HI, I&apos;M SADAMANI<span className={styles.dot}>.</span>
          </h2>

          <p className={styles.tagline}>
            Curiosity in design.{' '}
            <span className={styles.taglineAccent}>Precision in code.</span>
          </p>

          <p className={styles.bio}>{PROFILE_DATA.summary}</p>

          <div className={styles.eduCard}>
            <span className={styles.eduEyebrow}>EDUCATION &amp; CERTIFICATIONS</span>
            <h3 className={styles.eduDegree}>{EDUCATION_DATA.degree}</h3>
            <p className={styles.eduSchool}>
              {EDUCATION_DATA.institution} · {EDUCATION_DATA.period}
            </p>
            <div className={styles.eduBadges}>
              {CERTIFICATIONS_DATA.map((cert) => (
                <span key={cert} className={styles.eduBadge}>
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.right}>
          <figure className={styles.polaroid}>
            <div className={styles.polaroidImgWrap}>
              <img
                src={PROFILE_DATA.photoAsset}
                alt="Sada Mani — Full-Stack Developer"
                className={styles.polaroidImg}
              />
            </div>
            <figcaption className={styles.polaroidCaption}>
              SADAMANI / FULL-STACK DEVELOPER
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
