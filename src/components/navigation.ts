type Disclosure = {
  group: HTMLElement;
  link: HTMLAnchorElement;
  panel: HTMLUListElement;
};

export function setupNavigation(header: HTMLElement) {
  const mobileToggle = header.querySelector<HTMLButtonElement>('[data-mobile-toggle]');
  const nav = header.querySelector<HTMLElement>('[data-site-nav]');
  if (!mobileToggle || !nav) return;

  const desktop = window.matchMedia('(min-width: 56rem)');
  let active: Disclosure | undefined;
  let openedByHover = false;
  let hoverCloseTimer: number | undefined;

  function cancelHoverClose() {
    window.clearTimeout(hoverCloseTimer);
    hoverCloseTimer = undefined;
  }

  function closeDisclosure(restoreFocus = false) {
    cancelHoverClose();
    if (!active) return;
    const { link, panel } = active;
    if (restoreFocus) link.focus();
    active = undefined;
    link.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
  }

  function openDisclosure(disclosure: Disclosure, hover: boolean) {
    if (active !== disclosure) closeDisclosure();
    else cancelHoverClose();
    active = disclosure;
    openedByHover = hover;
    disclosure.link.setAttribute('aria-expanded', 'true');
    disclosure.panel.hidden = false;
  }

  function setMobileMenu(open: boolean) {
    header.toggleAttribute('data-mobile-open', open);
    mobileToggle?.setAttribute('aria-expanded', String(open));
    if (!open) closeDisclosure();
  }

  for (const group of nav.querySelectorAll<HTMLElement>('[data-nav-group]')) {
    const link = group.querySelector<HTMLAnchorElement>('[data-nav-topic]');
    const panel = group.querySelector('ul');
    if (!link || !panel) continue;

    const disclosure = { group, link, panel };
    link.setAttribute('aria-controls', panel.id);
    link.setAttribute('aria-expanded', 'false');
    link.addEventListener('focus', () => {
      if (active !== disclosure && link.matches(':focus-visible')) openDisclosure(disclosure, false);
    });
    link.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowDown') return;
      event.preventDefault();
      openDisclosure(disclosure, false);
      panel.querySelector('a')?.focus();
    });

    group.addEventListener('pointerenter', (event) => {
      if (!desktop.matches || event.pointerType !== 'mouse') return;
      if (active === disclosure) {
        cancelHoverClose();
        return;
      }
      if (active?.panel.contains(document.activeElement)) return;
      openDisclosure(disclosure, true);
    });

    group.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse' || active !== disclosure || !openedByHover) return;
      if (group.contains(document.activeElement)) return;
      cancelHoverClose();
      hoverCloseTimer = window.setTimeout(() => {
        hoverCloseTimer = undefined;
        if (active === disclosure && openedByHover && !group.contains(document.activeElement)) closeDisclosure();
      }, 200);
    });
  }

  mobileToggle.hidden = false;
  header.setAttribute('data-nav-ready', '');
  mobileToggle.addEventListener('click', () => setMobileMenu(!header.hasAttribute('data-mobile-open')));

  header.addEventListener('focusout', (event) => {
    const next = event.relatedTarget as Node | null;
    if (active?.group.contains(event.target as Node) && !active.group.contains(next)) closeDisclosure();
    if (next && !header.contains(next)) setMobileMenu(false);
  });

  document.addEventListener('pointerdown', (event) => {
    const target = event.target as Node;
    if (!header.contains(target)) setMobileMenu(false);
    else if (active && !active.group.contains(target)) closeDisclosure();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    if (active) {
      const focusInside = active.group.contains(document.activeElement);
      closeDisclosure(focusInside);
      if (focusInside) event.preventDefault();
    } else if (header.hasAttribute('data-mobile-open')) {
      setMobileMenu(false);
      mobileToggle.focus();
      event.preventDefault();
    }
  });

  desktop.addEventListener('change', () => {
    const focused = document.activeElement;
    if (desktop.matches) {
      if (focused === mobileToggle) header.querySelector<HTMLElement>('.wordmark')?.focus();
      if (active?.panel.contains(focused)) active.link.focus();
      setMobileMenu(false);
    } else {
      if (active?.panel.contains(focused)) active.link.focus();
      closeDisclosure();
      setMobileMenu(nav.contains(focused));
    }
  });
}
