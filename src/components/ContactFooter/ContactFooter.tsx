import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Asterisk,
  Check,
  Copy,
  Send,
} from 'lucide-react';
import { PROFILE_DATA } from '../../data/portfolioData';
import styles from './ContactFooter.module.css';

export default function ContactFooter() {
  const [copied, setCopied] = useState<boolean>(false);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [sigVisible, setSigVisible] = useState<boolean>(false);
  const sigRef = useRef<HTMLDivElement | null>(null);

  const emailAddress =
    PROFILE_DATA.socials.find((s) => s.id === 'email')?.displayValue ??
    'sadamanism97@gmail.com';

  useEffect(() => {
    const el = sigRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSigVisible(true);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject || `Portfolio Inquiry from ${name || 'Recruiter'}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${emailAddress}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <footer id="contact" className={styles.contactBand}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.left}>
            <span className={styles.eyebrow}>
              <Asterisk size={14} />
              <span>GET IN TOUCH</span>
            </span>
            <h2 className={styles.heading}>
              Let&apos;s build
              <br />
              something <span className={styles.headingAccent}>amazing.</span>
            </h2>
            <p className={styles.sub}>
              Tell me what you&apos;re working on. {PROFILE_DATA.location}.
            </p>

            <div className={styles.metaGroup}>
              <span className={styles.metaLabel}>EMAIL</span>
              <div className={styles.emailRow}>
                <a href={`mailto:${emailAddress}`} className={styles.emailLink}>
                  {emailAddress}
                </a>
                <button type="button" className={styles.copyBtn} onClick={handleCopy}>
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className={styles.metaGroup}>
              <span className={styles.metaLabel}>MY DIGITAL PRESENCE</span>
              <div className={styles.presenceLinks}>
                {PROFILE_DATA.socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target={s.external ? '_blank' : undefined}
                    rel={s.external ? 'noopener noreferrer' : undefined}
                    className={styles.presenceLink}
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.formCard}>
            <div className={styles.formTop}>
              <span>SEND A MESSAGE</span>
              <ArrowDownRight size={16} />
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.twoCol}>
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={styles.input}
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.input}
                  required
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={styles.input}
              />
              <textarea
                placeholder="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={styles.textarea}
                required
              />
              <button type="submit" className={styles.submitBtn}>
                <Send size={15} />
                <span>Open email draft</span>
              </button>
            </form>
          </div>
        </div>

        <div
          ref={sigRef}
          className={`${styles.signatureSection} ${
            sigVisible ? styles.signatureVisible : ''
          }`}
        >
          <span className={styles.noteEyebrow}>A NOTE FROM SADA MANI *</span>
          <svg
            viewBox="0 0 340 90"
            fill="none"
            className={styles.signatureSvg}
            aria-label="Sada Mani handwritten signature"
          >
            <defs>
              <linearGradient id="sigGrad" x1="0" y1="0" x2="340" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#a00019" />
                <stop offset="50%" stopColor="#e60023" />
                <stop offset="100%" stopColor="#fa5069" />
              </linearGradient>
            </defs>
            <path
              d="M28 56 C18 32, 48 16, 62 34 C72 48, 36 62, 54 62 C74 62, 82 38, 92 48 C98 54, 108 38, 118 48 C126 56, 138 30, 144 20 C148 34, 140 58, 154 56 C168 54, 178 36, 190 48 C202 60, 224 28, 240 42 C252 52, 268 38, 286 48 M20 74 C110 64, 220 64, 318 72"
              stroke="url(#sigGrad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              className={styles.signaturePath}
            />
          </svg>
          <p className={styles.tagline}>
            Designed with creativity. Developed with passion.
          </p>
        </div>

        <div className={styles.bottomBar}>
          <span>&copy; {new Date().getFullYear()} SADAMANI</span>
          <div className={styles.bottomLinks}>
            {PROFILE_DATA.socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target={s.external ? '_blank' : undefined}
                rel={s.external ? 'noopener noreferrer' : undefined}
                className={styles.bottomLink}
              >
                {s.label} &#8599;
              </a>
            ))}
          </div>
          <a href="#hero" className={styles.bottomLink}>
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
