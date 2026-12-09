import { FileText, Globe, Mail, Phone } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section id="home" className={`section ${styles.home}`}>
      <div className={`container ${styles.homeContainer}`}>
        <div className={styles.homeData}>
          <span className={styles.homeGreeting}>Hello, I&apos;m</span>
          <h1 className={styles.homeName}>
            Sadamani
            <br />S
          </h1>
        </div>

        <div className={styles.homeImage}>
          <div className={`blob-animate ${styles.homeBlob}`} aria-hidden="true" />
          <div className={styles.portraitFrame}>
            <img
              src={PERSONAL_INFO.avatarSourceImage}
              alt="Sadamani S — Full Stack Developer"
              className={styles.portraitImg}
            />
            <div className={styles.homeShadow} aria-hidden="true" />
          </div>
        </div>

        <div className={styles.homeInfo}>
          <span className={styles.homeCreative}>Creative</span>
          <div className={styles.professionBox}>
            <span className={styles.profession1}>Full Stack</span>
            <span className={styles.profession2}>Developer</span>
          </div>
        </div>

        <div className={styles.homeSocial}>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={20} />
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="GitHub"
          >
            <GitHubIcon size={20} />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className={styles.socialLink}
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
          <a
            href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
            className={styles.socialLink}
            aria-label="Phone"
          >
            <Phone size={20} />
          </a>
          <a
            href={PERSONAL_INFO.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="Portfolio"
          >
            <Globe size={20} />
          </a>
        </div>

        <a href="#projects" className={styles.homeCv}>
          <span>Projects</span>
          <FileText size={18} />
        </a>
      </div>
    </section>
  );
}
