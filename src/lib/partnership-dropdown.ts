const PARTNERSHIP_ITEMS = [
  { href: '/partnership', label: 'Ringkasan Partnership', color: 'var(--purple)' },
  { href: '/partnership/sponsorship', label: 'Laman Sponsorship', color: 'var(--magenta)' },
  { href: '/partnership/media-partner', label: 'Laman Media Partner', color: 'var(--teal)' },
] as const;

/**
 * Upgrades the single Partnership link inside a redesign navbar into an
 * accessible hover + click dropdown menu on both desktop and mobile drawers.
 */
export function mountPartnershipDropdown(root: HTMLElement): () => void {
  const linksContainer = root.querySelector<HTMLElement>('#links');
  const partnershipLink = linksContainer?.querySelector<HTMLAnchorElement>(':scope > a[href="/partnership"]');
  if (!linksContainer || !partnershipLink) return () => {};

  const menuToggle = root.querySelector<HTMLButtonElement>('#menu-toggle');
  const pathname = window.location.pathname;
  const isPartnershipActive =
    partnershipLink.classList.contains('on') || pathname.startsWith('/partnership');

  const wrapper = document.createElement('div');
  wrapper.className = 'nav-dd';

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = isPartnershipActive ? 'nav-dd-btn on' : 'nav-dd-btn';
  trigger.setAttribute('aria-haspopup', 'menu');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.append(document.createTextNode('Partnership '));

  const caret = document.createElement('span');
  caret.className = 'nav-dd-caret';
  caret.setAttribute('aria-hidden', 'true');
  caret.textContent = '▾';
  trigger.append(caret);

  const menu = document.createElement('div');
  menu.className = 'nav-dd-menu';
  menu.setAttribute('role', 'menu');

  const setOpen = (open: boolean) => {
    wrapper.classList.toggle('open', open);
    trigger.setAttribute('aria-expanded', String(open));
  };

  PARTNERSHIP_ITEMS.forEach((item) => {
    const subLink = document.createElement('a');
    subLink.href = item.href;
    subLink.setAttribute('role', 'menuitem');
    const isCurrent = pathname === item.href;
    if (isCurrent) {
      subLink.className = 'on';
      subLink.setAttribute('aria-current', 'page');
    }

    const dot = document.createElement('span');
    dot.className = 'nav-dd-dot';
    dot.setAttribute('aria-hidden', 'true');
    dot.style.setProperty('--c', item.color);

    const label = document.createElement('span');
    label.textContent = item.label;

    subLink.append(dot, label);
    subLink.addEventListener('click', () => {
      setOpen(false);
      linksContainer.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', 'Buka menu');
    });
    menu.append(subLink);
  });

  wrapper.append(trigger, menu);
  partnershipLink.replaceWith(wrapper);

  const onTriggerClick = (event: MouseEvent) => {
    event.stopPropagation();
    const nextOpen = !wrapper.classList.contains('open');
    if (nextOpen) {
      delete wrapper.dataset.closed;
    } else {
      wrapper.dataset.closed = '1';
    }
    setOpen(nextOpen);
  };

  const onWrapperMouseLeave = () => {
    delete wrapper.dataset.closed;
  };

  const onDocumentClick = (event: MouseEvent) => {
    if (event.target instanceof Node && !wrapper.contains(event.target)) {
      setOpen(false);
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && (wrapper.classList.contains('open') || wrapper.matches(':hover, :focus-within'))) {
      wrapper.dataset.closed = '1';
      setOpen(false);
      trigger.focus();
    }
  };

  trigger.addEventListener('click', onTriggerClick);
  wrapper.addEventListener('mouseleave', onWrapperMouseLeave);
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('keydown', onKeyDown);

  return () => {
    trigger.removeEventListener('click', onTriggerClick);
    wrapper.removeEventListener('mouseleave', onWrapperMouseLeave);
    document.removeEventListener('click', onDocumentClick);
    document.removeEventListener('keydown', onKeyDown);
    if (wrapper.isConnected) wrapper.replaceWith(partnershipLink);
  };
}

