import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Asterisk } from 'lucide-react';
import styles from './Preloader.module.css';

interface PreloaderProps {
  assets: string[];
  onComplete: () => void;
}

export default function Preloader({ assets, onComplete }: PreloaderProps) {
  const [percent, setPercent] = useState<number>(0);
  const [done, setDone] = useState<boolean>(false);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef<boolean>(false);

  useEffect(() => {
    let loadedCount = 0;
    const total = Math.max(assets.length, 1);
    let targetPercent = 0;
    let displayPercent = 0;
    let rafId: number | null = null;

    const preloadImage = (src: string): Promise<void> =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });

    assets.forEach((src) => {
      void preloadImage(src).then(() => {
        loadedCount += 1;
        targetPercent = Math.round((loadedCount / total) * 100);
      });
    });

    const fallbackTimer = window.setTimeout(() => {
      targetPercent = 100;
    }, 1600);

    const tick = () => {
      displayPercent += (targetPercent - displayPercent) * 0.16;
      const rounded = Math.min(100, Math.ceil(displayPercent));
      setPercent(rounded);

      if (fillRef.current) {
        fillRef.current.style.setProperty('--progress', `${rounded}%`);
      }

      if (rounded >= 100 && targetPercent >= 100 && !completedRef.current) {
        completedRef.current = true;
        window.clearTimeout(fallbackTimer);

        if (curtainRef.current) {
          gsap.to(curtainRef.current, {
            yPercent: -100,
            duration: 0.85,
            ease: 'power4.inOut',
            delay: 0.16,
            onComplete: () => {
              setDone(true);
              onComplete();
            },
          });
        } else {
          setDone(true);
          onComplete();
        }
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(fallbackTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [assets, onComplete]);

  if (done) return null;

  return (
    <div ref={curtainRef} className={styles.curtain} aria-label="Loading portfolio">
      <div className={styles.spacer} />

      <div className={styles.brandBlock}>
        <span className={styles.asteriskBadge}>
          <Asterisk size={28} />
        </span>
        <div className={styles.wordmark}>
          SADA<span className={styles.wordmarkAccent}>MANI</span>
          <sup className={styles.supTag}>DEV</sup>
        </div>
        <span className={styles.subline}>FULL-STACK / API / CLOUD</span>
      </div>

      <div className={styles.progressBlock}>
        <div className={styles.progressMeta}>
          <span>LOADING PORTFOLIO</span>
          <span className={styles.counter}>{percent}%</span>
        </div>
        <div className={styles.track}>
          <div ref={fillRef} className={styles.fill} />
        </div>
      </div>
    </div>
  );
}
