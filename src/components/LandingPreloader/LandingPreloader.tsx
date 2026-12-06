'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './LandingPreloader.css';

const SESSION_KEY = 'artphoria-video-opening-seen';

export function LandingPreloader() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const exitRef = useRef<gsap.core.Timeline | null>(null);
  const finishRef = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const curtain = curtainRef.current;
    const video = videoRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!dialog || !curtain || !video) return;
    if (motion.matches) {
      video.pause();
      dialog.close();
      return;
    }
    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        video.pause();
        dialog.close();
        return;
      }
    } catch {
      // Blocked storage must not prevent the visitor from entering the site.
    }

    const previousFocus = document.activeElement;
    const previousOverflow = document.documentElement.style.overflow;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);
      exitRef.current?.kill();
      exitRef.current = null;
      video.pause();
      dialog.close();
      video.style.opacity = '';
      curtain.style.removeProperty('--opening-radius');
      document.documentElement.style.overflow = previousOverflow;
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // A disabled session store must never leave the page covered.
      }
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };

    finishRef.current = finish;
    const timeout = setTimeout(finish, 15000);
    dialog.close();
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    motion.addEventListener('change', finish);
    video.muted = false;
    void video.play().catch(() => {
      if (finished) return;
      video.muted = true;
      void video.play().catch(finish);
    });

    return () => {
      clearTimeout(timeout);
      motion.removeEventListener('change', finish);
      exitRef.current?.kill();
      exitRef.current = null;
      video.pause();
      dialog.close();
      video.style.opacity = '';
      curtain.style.removeProperty('--opening-radius');
      document.documentElement.style.overflow = previousOverflow;
      finishRef.current = () => {};
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      open
      className="artphoria-preloader"
      aria-label="Animasi pembuka Artphoria"
      onCancel={(event) => {
        event.preventDefault();
        finishRef.current();
      }}
    >
      <div ref={curtainRef} className="artphoria-preloader-curtain" aria-hidden="true" />
      <video
        ref={videoRef}
        className="artphoria-preloader-video"
        playsInline
        preload="auto"
        aria-hidden="true"
        onEnded={() => {
          const video = videoRef.current;
          const curtain = curtainRef.current;
          if (video && curtain) {
            exitRef.current = gsap.timeline({ onComplete: () => finishRef.current() })
              .to(video, { opacity: 0, duration: 0.18, ease: 'none' })
              .to(curtain, { '--opening-radius': '75vmax', duration: 0.8, ease: 'power3.inOut' });
          }
        }}
        onError={() => finishRef.current()}
      >
        <source src="/artphoria-opening-transparent.webm" type="video/webm" />
        <source src="/artphoria-opening-fallback.mp4" type="video/mp4" />
      </video>
    </dialog>
  );
}
