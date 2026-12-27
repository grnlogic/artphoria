// Only the greeting starts below the edge. Every other clip starts and ends at rest.
const sequence = ['intro', 'idle', 'theatre', 'idle', 'paint', 'idle'] as const;
const nextIndex = (index: number) => index === sequence.length - 1 ? 2 : index + 1;

// Some browsers decode VP9 but paint its transparent pixels black.
function hasAlpha(video: HTMLVideoElement) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const context = canvas.getContext('2d');
  if (!context) return false;
  context.drawImage(video, 0, 0, 1, 1, 0, 0, 1, 1);
  return context.getImageData(0, 0, 1, 1).data[3] === 0;
}

export function mountHeroAlpaca(stage: HTMLElement, opening: HTMLDialogElement | null) {
  const mobile = matchMedia('(max-width: 760px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clips = new Map<string, HTMLVideoElement>();
  let inView = false;
  let greeted = false;
  let checkedAlpha = false;
  let index = 0;
  let current: HTMLVideoElement | undefined;
  let still = false;

  function clear() {
    current = undefined;
    for (const video of clips.values()) {
      video.onplaying = video.onended = video.onerror = null;
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    clips.clear();
    stage.replaceChildren();
  }

  function url(name: string, ext: string) {
    return `/hero-alpaca/hero-${name}-${mobile.matches ? 'mobile' : 'desktop'}.${ext}`;
  }

  function showStill() {
    clear();
    still = true;
    const image = new Image();
    image.alt = '';
    image.src = url('rest', 'png');
    stage.append(image);
  }

  function clipAt(position: number) {
    const name = sequence[position];
    const cached = clips.get(name);
    if (cached) return cached;

    const video = document.createElement('video');
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.disablePictureInPicture = true;
    video.preload = 'auto';
    video.onerror = showStill;
    video.onplaying = () => {
      if (video !== current) return;
      if (!checkedAlpha) {
        try {
          if (!hasAlpha(video)) return showStill();
        } catch {
          return showStill();
        }
        checkedAlpha = true;
      }
      greeted = true;
      // Keep the previous final frame visible until its successor can play.
      for (const clip of clips.values()) {
        clip.classList.toggle('is-showing', clip === video);
      }
      clipAt(nextIndex(index));
    };
    video.onended = () => {
      if (current !== video) return;
      video.autoplay = false;
      index = nextIndex(index);
      current = clipAt(index);
      sync();
    };
    clips.set(name, video);
    stage.append(video);
    video.src = url(name, 'webm');
    return video;
  }

  function sync() {
    if (still || !current) return;
    const video = current;
    video.autoplay = inView && !document.hidden && !opening?.open;
    if (!video.autoplay) {
      video.pause();
    } else if (video.paused) {
      if (video.ended) video.currentTime = 0;
      void video.play().catch((error: DOMException) => {
        if (current === video && video.autoplay && error.name !== 'AbortError') showStill();
      });
    }
  }

  function configure() {
    if (reduced.matches || !document.createElement('video').canPlayType('video/webm; codecs="vp9"')) {
      return showStill();
    }
    clear();
    still = false;
    index = greeted ? 1 : 0;
    current = clipAt(index);
    sync();
  }

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting && (greeted || entry.intersectionRatio >= 0.5);
    sync();
  }, { threshold: [0, 0.5] });
  observer.observe(stage);
  opening?.addEventListener('close', sync);
  document.addEventListener('visibilitychange', sync);
  mobile.addEventListener('change', configure);
  reduced.addEventListener('change', configure);
  configure();

  return () => {
    observer.disconnect();
    opening?.removeEventListener('close', sync);
    document.removeEventListener('visibilitychange', sync);
    mobile.removeEventListener('change', configure);
    reduced.removeEventListener('change', configure);
    clear();
  };
}
