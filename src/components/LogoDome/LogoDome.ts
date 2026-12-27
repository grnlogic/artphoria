export type GalleryLogo = {
  name: string;
  src: string;
  color: string;
  white?: boolean;
};

export function logoDomeMarkup(id: string, eyebrow: string, title: string) {
  return `
<section class="logo-dome" id="${id}" aria-labelledby="dome-title">
  <div class="dhead">
    <div class="eyebrow">${eyebrow}</div>
    <h2 class="disp" id="dome-title">${title}<br><span class="serif">Artphoria</span></h2>
    <div class="dcount"><b id="dcount">0</b><span>${title} Terkonfirmasi</span></div>
  </div>
  <div class="domewrap" id="domewrap">
    <div class="sphere" id="sphere"></div>
    <div class="dvig"></div>
  </div>
  <dialog class="viewer" id="viewer" aria-labelledby="vname">
    <div class="vcard" id="vcard">
      <button type="button" class="vx" id="vx" aria-label="Tutup">✕</button>
      <div class="vmono" id="vmono"></div>
      <h3 id="vname"></h3>
    </div>
  </dialog>
</section>`;
}

function logoImage(logo: GalleryLogo) {
  const image = new Image();
  image.alt = '';
  image.src = logo.src;
  if (logo.white) image.className = 'white-logo';
  return image;
}

export function mountLogoDome(root: HTMLElement, logos: readonly GalleryLogo[], reduced: boolean) {
  const dome = root.querySelector<HTMLElement>('.logo-dome');
  const wrap = dome?.querySelector<HTMLElement>('.domewrap');
  const sphere = dome?.querySelector<HTMLElement>('.sphere');
  const count = dome?.querySelector<HTMLElement>('#dcount');
  const viewer = dome?.querySelector<HTMLDialogElement>('#viewer');
  const viewerLogo = viewer?.querySelector<HTMLElement>('#vmono');
  const viewerName = viewer?.querySelector<HTMLElement>('#vname');
  if (!dome || !wrap || !sphere || !viewer || !viewerLogo || !viewerName || !count || !logos.length) return;

  const controller = new AbortController();
  const { signal } = controller;
  const openViewer = (index: number) => {
    const logo = logos[index];
    viewerLogo.replaceChildren(logoImage(logo));
    viewerName.textContent = logo.name;
    viewer.showModal();
  };
  viewer.querySelector('#vx')?.addEventListener('click', () => viewer.close(), { signal });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  }, { signal });

  // The number of logos is independent of the decorative repetitions around the dome.
  const single = logos.length === 1;
  dome.classList.toggle('single-logo', single);
  const columns = 24;
  const rows = 5;
  const middle = Math.floor(rows / 2);
  const step = 360 / columns;
  let rotationY = single ? 0 : -8, rotationX = single ? 0 : -4;
  let velocityX = 0, velocityY = 0, idleTime = 0;
  let pointerId: number | null = null, lastX = 0, lastY = 0, moved = 0;
  const position = () => {
    sphere.style.transform = `translateZ(860px) rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
  };

  for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
    const latitude = (row - middle) * (step + .5);
    const longitude = column * step + (row % 2 === middle % 2 ? 0 : step / 2);
    const index = (column + row * 3) % logos.length;
    const logo = logos[index];
    const primary = row === middle && column < logos.length;
    const tile: HTMLElement = document.createElement(primary ? 'button' : 'span');
    tile.className = 'tile';
    tile.style.transform = `rotateY(${longitude}deg) rotateX(${latitude}deg) translateZ(-1000px)`;
    // Expose each logo once in the tab order and bring it to the front on focus.
    if (tile instanceof HTMLButtonElement) {
      tile.type = 'button';
      tile.setAttribute('aria-label', `Lihat logo ${logo.name}`);
      tile.setAttribute('aria-haspopup', 'dialog');
      tile.addEventListener('focus', () => {
        if (!tile.matches(':focus-visible')) return;
        velocityX = velocityY = rotationX = 0;
        rotationY = -longitude;
        position();
      });
    } else {
      tile.setAttribute('aria-hidden', 'true');
    }
    const face = document.createElement('span');
    face.className = 'tc';
    face.style.setProperty('--c', logo.color);
    const name = document.createElement('b');
    name.textContent = logo.name;
    face.append(logoImage(logo), name);
    tile.append(face);
    tile.addEventListener('click', event => {
      if (event.detail === 0 || moved < 6) openViewer(index);
    });
    sphere.append(tile);
  }
  position();

  wrap.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    pointerId = event.pointerId;
    moved = 0;
    lastX = event.clientX;
    lastY = event.clientY;
  }, { signal });
  wrap.addEventListener('pointermove', event => {
    if (event.pointerId !== pointerId) return;
    const dx = event.clientX - lastX, dy = event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    moved += Math.abs(dx) + Math.abs(dy);
    if (moved < 6) return;
    if (!wrap.hasPointerCapture(event.pointerId)) {
      wrap.setPointerCapture(event.pointerId);
      wrap.classList.add('drag');
    }
    velocityX = -dx * .2;
    velocityY = dy * .12;
    rotationY += velocityX;
    rotationX = Math.max(-16, Math.min(16, rotationX + velocityY));
    idleTime = 0;
    position();
  }, { signal });
  const release = (event: PointerEvent) => {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    wrap.classList.remove('drag');
  };
  window.addEventListener('pointerup', release, { signal });
  window.addEventListener('pointercancel', release, { signal });

  let previousTime = 0, counted = reduced || single ? 1 : 0;
  count.textContent = String(counted * logos.length);
  const frame = (now: number) => {
    if (reduced || viewer.open) return;
    const box = dome.getBoundingClientRect();
    if (box.bottom <= 0 || box.top >= innerHeight) return;
    const delta = Math.min(50, now - previousTime);
    previousTime = now;
    if (counted < 1 && box.top < innerHeight * .7) {
      counted = Math.min(1, counted + delta / 1400);
      count.textContent = String(Math.round(logos.length * (1 - (1 - counted) ** 3)));
    }
    if (pointerId !== null || (sphere.contains(document.activeElement) && document.activeElement?.matches(':focus-visible'))) return;
    rotationY += velocityX;
    rotationX += velocityY;
    velocityX *= .94;
    velocityY *= .9;
    if (Math.abs(velocityX) < .02 && Math.abs(velocityY) < .02) {
      idleTime += delta;
      if (idleTime > 600) rotationY += delta * .004;
    }
    rotationX += (Math.max(-12, Math.min(12, rotationX)) - rotationX) * .1;
    position();
  };

  return {
    frame,
    openViewer,
    dispose() {
      controller.abort();
      viewer.close();
      sphere.replaceChildren();
    },
  };
}
