import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback
    }
  };

  return (
    <footer id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <div className={styles.contactTop}>
          <h2 className={`section__title ${styles.contactTitle}`}>
            Contact <span>Me</span>
          </h2>
          <p className={styles.contactSubtitle}>Tell me about your next project.</p>

          <button
            type="button"
            id="contact-btn"
            className="button"
            onClick={handleCopyEmail}
          >
            {copied ? (
              <>
                <span>Email Copied</span>
                <Check size={17} />
              </>
            ) : (
              <>
                <span>Copy Email</span>
                <Copy size={17} />
              </>
            )}
          </button>
        </div>

        <div className={styles.contactGrid}>
          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>Email</span>
            <a href={`mailto:${PERSONAL_INFO.email}`} className={styles.infoValue}>
              {PERSONAL_INFO.email}
            </a>

            <span className={styles.infoLabel}>Location</span>
            <span className={styles.infoValue}>Chennai / Thoothukudi, India</span>
          </div>

          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>Social Media</span>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.arrowLink}
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.arrowLink}
            >
              <span>GitHub</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={PERSONAL_INFO.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.arrowLink}
            >
              <span>Portfolio</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>Write Me &amp; We&apos;ll Talk</span>
            <a href={`mailto:${PERSONAL_INFO.email}`} className={styles.arrowLink}>
              <span>Email Me</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
              className={styles.arrowLink}
            >
              <span>{PERSONAL_INFO.phone}</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className={styles.footer}>
          <p className={styles.copyText}>
            All Rights Reserved By <span>{PERSONAL_INFO.name}</span> &copy;{' '}
            {new Date().getFullYear()}
          </p>
        </div>
      </div>

      <div className={`blob-animate ${styles.footerBlob}`} aria-hidden="true" />
    </footer>
  );
}
