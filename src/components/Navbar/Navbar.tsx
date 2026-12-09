import { useState } from 'react';
import { ArrowUpRight, Asterisk, Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Projects', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Tech Stack', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <a href="#hero" className={styles.brand}>
            <span className={styles.brandIcon} aria-hidden="true">
              <Asterisk size={18} />
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>
                SADA<span className={styles.brandAccent}>MANI.</span>
              </span>
              <span className={styles.brandSub}>FULL-STACK DEVELOPER</span>
            </span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className={styles.navList}>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.navLink}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.rightActions}>
            <a href="#contact" className={styles.talkBtn}>
              <span>Let&apos;s talk</span>
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              className={styles.menuBtn}
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`${styles.mobileDrawer} ${open ? styles.mobileDrawerOpen : ''}`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={styles.drawerLink}
            onClick={() => setOpen(false)}
          >
            <span>{item.label}</span>
            <ArrowUpRight size={16} />
          </a>
        ))}
      </div>
    </>
  );
}
