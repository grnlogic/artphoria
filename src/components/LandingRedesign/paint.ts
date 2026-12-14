const clamp = (value: number) => Math.max(0, Math.min(1, value));

const width = 1377;
const height = 739;
const centerX = width / 2;
const centerY = height / 2;
const positions = [
  ['purple', 801, 30, 180, 224], ['pink', 925, 63, 356, 207], ['green', 87, 84, 194, 235],
  ['pinkS', 53, 254, 62, 74], ['greenS', 1243, 260, 74, 59], ['blue', 1188, 302, 159, 175],
  ['blueS', 58, 321, 67, 102], ['orange', 30, 403, 136, 188], ['pinkM', 312, 444, 83, 94],
  ['yellow', 174, 471, 236, 238], ['teal', 373, 486, 334, 222], ['star', 1022, 220, 74, 74],
  ['word', 124, 190, 1061, 272],
] as const;

export const logoPieces = positions.map(([name, x, y, w]) =>
  `<img class="${name}" src="/landing-redesign/${name}.webp" alt="" style="left:${x / width * 100}%;top:${y / height * 100}%;width:${w / width * 100}%">`,
).join('');

export function assembleLogo(pieces: HTMLImageElement[], progress: number, opening = false) {
  pieces.forEach((piece, index) => {
    const [name, x, y, w, h] = positions[index];
    const isWord = name === 'word';
    const t = clamp((progress - (isWord ? 0.5 : index * 0.012)) / 0.65);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    if (isWord) {
      const reveal = clamp((progress - 0.55) / 0.4);
      const amount = opening ? 1 - (1 - reveal) ** 3 : reveal;
      piece.style.opacity = String(amount);
      piece.style.transform = `translateY(${(1 - amount) * 26}px) scale(${0.94 + amount * 0.06})`;
      if (!opening) piece.style.filter = amount >= 1 ? '' : `blur(${(1 - amount) * 10}px)`;
      return;
    }
    const px = x + w / 2;
    const py = y + h / 2;
    const radius = Math.hypot(px - centerX, py - centerY) + (1 - eased) * width * 0.55;
    const angle = Math.atan2(py - centerY, px - centerX) - (1 - eased) * Math.PI * 1.7;
    const tx = centerX + radius * Math.cos(angle) - px;
    const ty = centerY + radius * Math.sin(angle) - py;
    const scale = opening ? 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2 : eased;
    piece.style.opacity = String(0.25 + 0.75 * clamp(t * 3));
    piece.style.transform = `translate(${tx / w * 100}%, ${ty / h * 100}%) rotate(${(eased - 1) * 220 + (name === 'star' ? progress * 540 : 0)}deg) scale(${0.25 + 0.75 * scale})`;
  });
}

const colors = ['#57438a', '#d8517f', '#3fa39b', '#f4d54e', '#ee8f2a', '#4e9e6e', '#2a68b0'];

export function paintSplash(root: HTMLElement, clientX: number, clientY: number) {
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let index = 0; index < 7; index++) {
    const dot = document.createElement('i');
    const size = index ? 6 + Math.random() * 16 : 38 + Math.random() * 24;
    dot.className = 'splat';
    dot.style.cssText = `left:${clientX - size / 2}px;top:${clientY - size / 2}px;width:${size}px;height:${size}px;background:${color}`;
    root.append(dot);
    const angle = Math.random() * Math.PI * 2;
    const radius = index ? 40 + Math.random() * 90 : 0;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    dot.animate([
      { transform: 'translate(0, 0) scale(.1)', opacity: 0.95 },
      { transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 0.85, offset: 0.4 },
      { transform: `translate(${x * 1.2}px, ${y * 1.2 + 30}px) scale(.4)`, opacity: 0 },
    ], { duration: 1500, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => dot.remove();
  }
}
