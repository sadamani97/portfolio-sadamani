import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      let current = '';

      NAV_LINKS.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (!section) return;
        const top = section.offsetTop - 120;
        const height = section.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          current = id;
        }
      });

      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={styles.header}>
      <div className={`blob-animate ${styles.headerBlob}`} aria-hidden="true" />
      <nav className={`container ${styles.nav}`} aria-label="Primary navigation">
        <a href="#home" className={styles.logo}>
          Sadamani S
        </a>

        <ul className={styles.navList}>
          {NAV_LINKS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`${styles.navLink} ${
                  activeId === item.id ? styles.activeLink : ''
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
