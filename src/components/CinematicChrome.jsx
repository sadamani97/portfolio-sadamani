import { useEffect, useState } from 'react';
import styles from './CinematicChrome.module.css';

const CHAPTERS = [
  { threshold: 0, label: 'ACT I // PROLOGUE' },
  { threshold: 0.12, label: 'ACT II // BIOGRAPHY' },
  { threshold: 0.25, label: 'ACT III // ARSENAL' },
  { threshold: 0.38, label: 'ACT IV // FEATURE REEL' },
  { threshold: 0.9, label: 'ACT V // CREDITS' },
];

export default function CinematicChrome() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeChapter =
    [...CHAPTERS].reverse().find((c) => progress >= c.threshold)?.label ||
    CHAPTERS[0].label;

  const totalFrames = Math.floor(progress * 2400);
  const seconds = String(Math.floor(totalFrames / 24) % 60).padStart(2, '0');
  const minutes = String(Math.floor(totalFrames / (24 * 60))).padStart(2, '0');
  const frames = String(totalFrames % 24).padStart(2, '0');
  const timecode = `00:${minutes}:${seconds}:${frames}`;

  return (
    <>
      <div className={styles.vignette} aria-hidden="true" />

      <div className={styles.topBar} aria-hidden="true">
        <span className={styles.recIndicator}>
          <span className={styles.recDot} />
          <span>2.39:1 ANAMORPHIC</span>
        </span>
        <span>{activeChapter}</span>
        <span>24 FPS // 4K</span>
      </div>

      <div className={styles.bottomBar} aria-hidden="true">
        <span>TC {timecode}</span>
        <div className={styles.progressTrack}>
          <div
            className={styles.progressFill}
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
        <span>{Math.round(progress * 100)}%</span>
      </div>
    </>
  );
}
