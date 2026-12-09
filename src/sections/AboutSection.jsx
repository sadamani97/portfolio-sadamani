import { ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import styles from './AboutSection.module.css';

export default function AboutSection() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className={`container ${styles.aboutContainer}`}>
        <div className={styles.aboutData}>
          <h2 className={`section__title ${styles.aboutTitle}`}>
            <span>Creativity</span>
            <br />
            Is My Passion
          </h2>

          <p className={styles.aboutDescription}>
            I&apos;m a <b>Full Stack Developer</b> with hands-on industry internship
            experience at Remitbee building production-grade web applications, RESTful APIs,
            and relational/NoSQL databases. I combine strong <b>skills and creativity</b>{' '}
            across React.js, Next.js, Node.js, Express.js, TypeScript, MySQL, and Docker
            to deliver scalable, reliable software.
          </p>

          <a href="#contact" className="button">
            <span>Get in Touch</span>
            <ArrowRight size={17} />
          </a>
        </div>

        <div className={styles.aboutImage}>
          <div className={`blob-animate ${styles.blobTopLeft}`} aria-hidden="true" />
          <div className={`blob-animate ${styles.blobBottomRight}`} aria-hidden="true" />
          <div className={styles.portraitBox}>
            <img
              src={PERSONAL_INFO.profileImage}
              alt="Sadamani S portrait"
              className={styles.portraitImg}
            />
            <div className={styles.aboutShadow} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
