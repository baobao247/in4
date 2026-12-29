(function (global) {
  'use strict';

  const BariHub = (global.BariHub = global.BariHub || {});
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const ICON_PATHS = {
    crown: ['M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z', 'M5 21h14'],
    workflow: ['M3 3h6v6H3z', 'M15 15h6v6h-6z', 'M9 6h4a2 2 0 0 1 2 2v7'],
    'pen-tool': ['M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z', 'm18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18', 'm2.3 2.3 7.286 7.286'],
    moon: ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z', 'M19 3v4', 'M21 5h-4'],
    'file-text': ['M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z', 'M14 2v4a2 2 0 0 0 2 2h4', 'M10 9H8', 'M16 13H8', 'M16 17H8'],
    'align-left': ['M21 6H3', 'M15 12H3', 'M17 18H3'],
    brain: ['M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z', 'M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z'],
    calculator: ['M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z', 'M8 6h8', 'M8 10h.01', 'M12 10h.01', 'M16 10h.01', 'M8 14h.01', 'M12 14h.01', 'M16 14h.01', 'M8 18h.01', 'M12 18h4'],
    'list-checks': ['M3 17l2 2 4-4', 'M3 7l2 2 4-4', 'M13 6h8', 'M13 12h8', 'M13 18h8'],
    shield: ['M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'],
    dices: ['M3 11a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M11 9V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-4', 'M7 13h.01', 'M9 15h.01', 'M16 7h.01'],
    cake: ['M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8', 'M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1', 'M2 21h20', 'M7 8v3', 'M12 8v3', 'M17 8v3', 'M7 4h.01', 'M12 4h.01', 'M17 4h.01'],
    gift: ['M20 12v10H4V12', 'M2 7h20v5H2z', 'M12 22V7', 'M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z', 'M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z'],
    mail: ['M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z', 'M22 6l-10 7L2 6'],
    contrast: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z', 'M12 2v20'],
    layers: ['M12 2 2 7l10 5 10-5-10-5z', 'M2 17l10 5 10-5', 'M2 12l10 5 10-5'],
    heart: ['M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'],
    github: ['M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4', 'M9 18c-4.51 2-5-2-7-2'],
    facebook: ['M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z'],
    linkedin: ['M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z', 'M2 9h4v12H2z', 'M4 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z']
  };

  function createSvgIcon(name) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'cmd-item-svg');

    const paths = ICON_PATHS[name] || ICON_PATHS.layers;
    paths.forEach(function (d) {
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', d);
      svg.appendChild(path);
    });
    return svg;
  }

  function initCommandPalette() {
    const dialog = document.getElementById('cmdPalette');
    const input = document.getElementById('cmdInput');
    const resultsEl = document.getElementById('cmdResults');
    const openBtn = document.getElementById('openCmdPalette');
    const closeBtn = document.getElementById('cmdCloseBtn');
    const countEl = document.getElementById('cmdCount');

    if (!dialog || !input || !resultsEl) return;

    const Utils = BariHub.Utils;
    const catalog = Array.isArray(BariHub.CATALOG) ? BariHub.CATALOG : [];

    // Update 2405 catalog subtitle dynamically with computed Vietnam UTC+7 age
    if (Utils && Utils.getVietnamBirthdayAge) {
      const baoAge = Utils.getVietnamBirthdayAge(2008, 5, 24);
      catalog.forEach(function (entry) {
        if (entry.id === '2405') {
          entry.subtitle = 'Countdown & Life Memories · Đón tuổi ' + baoAge + ' (24/05/2008)';
          entry.keywords = entry.keywords + ' tuoi ' + baoAge;
        }
      });
    }

    let filteredItems = catalog.slice();
    let activeIndex = 0;

    function isOutsideDialog(event) {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    }

    // Safari fallback for <dialog closedby="any">
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', function (e) {
        pressedOutside = isOutsideDialog(e);
      });
      dialog.addEventListener('pointerup', function (e) {
        if (pressedOutside && isOutsideDialog(e)) {
          dialog.close();
        }
        pressedOutside = false;
      });
    }

    // Reset returnValue on close to prevent stale values
    dialog.addEventListener('close', function () {
      dialog.returnValue = '';
      input.value = '';
      activeIndex = 0;
    });

    function executeItem(item) {
      if (!item) return;
      dialog.close('select');

      if (item.action === 'copy-email') {
        if (Utils && Utils.copyEmail) Utils.copyEmail('zsbao40@gmail.com');
        return;
      }
      if (item.action === 'toggle-theme') {
        if (BariHub.Theme && BariHub.Theme.toggle) BariHub.Theme.toggle();
        return;
      }
      if (item.action === 'tab-project') {
        if (BariHub.App && BariHub.App.switchView) BariHub.App.switchView('project', true);
        return;
      }
      if (item.action === 'tab-individual') {
        if (BariHub.App && BariHub.App.switchView) BariHub.App.switchView('individual', true);
        return;
      }
      if (item.url) {
        const targetUrl = Utils ? Utils.rewriteProjectUrl(item.url) : item.url;
        const win = global.open(targetUrl, '_blank', 'noopener,noreferrer');
        if (!win) {
          global.location.href = targetUrl;
        }
      }
    }

    function updateActiveOption(scrollIntoView) {
      const options = resultsEl.querySelectorAll('.cmd-option');
      if (!options.length) {
        input.removeAttribute('aria-activedescendant');
        return;
      }
      if (activeIndex < 0) activeIndex = options.length - 1;
      if (activeIndex >= options.length) activeIndex = 0;

      options.forEach(function (opt, idx) {
        const isSelected = idx === activeIndex;
        opt.classList.toggle('is-active', isSelected);
        opt.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        if (isSelected) {
          input.setAttribute('aria-activedescendant', opt.id);
          if (scrollIntoView && typeof opt.scrollIntoView === 'function') {
            opt.scrollIntoView({ block: 'nearest' });
          }
        }
      });
    }

    function renderResults(query) {
      filteredItems = catalog.filter(function (item) {
        if (!query) return true;
        const haystack = [item.title, item.subtitle, item.group, item.badge, item.keywords].join(' ');
        return Utils ? Utils.matchesTokens(haystack, query) : true;
      });

      resultsEl.textContent = '';
      activeIndex = 0;

      if (countEl) {
        countEl.textContent = filteredItems.length + ' kết quả';
      }

      if (!filteredItems.length) {
        const empty = document.createElement('div');
        empty.className = 'cmd-empty';
        empty.textContent = 'Không tìm thấy dự án hoặc thao tác khớp với "' + query.trim() + '".';
        resultsEl.appendChild(empty);
        input.removeAttribute('aria-activedescendant');
        return;
      }

      const frag = document.createDocumentFragment();
      let lastGroup = '';
      let optionCounter = 0;

      filteredItems.forEach(function (item) {
        if (item.group !== lastGroup) {
          lastGroup = item.group;
          const groupHeading = document.createElement('div');
          groupHeading.className = 'cmd-group-label';
          groupHeading.setAttribute('role', 'presentation');
          groupHeading.textContent = item.group;
          frag.appendChild(groupHeading);
        }

        const idx = optionCounter++;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'cmd-opt-' + item.id;
        btn.className = 'cmd-option';
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
        btn.dataset.index = String(idx);

        const iconWrap = document.createElement('span');
        iconWrap.className = 'cmd-item-icon';
        iconWrap.appendChild(createSvgIcon(item.icon));

        const textWrap = document.createElement('span');
        textWrap.className = 'cmd-item-text';

        const titleEl = document.createElement('span');
        titleEl.className = 'cmd-item-title';
        titleEl.textContent = item.title;

        const subEl = document.createElement('span');
        subEl.className = 'cmd-item-sub';
        subEl.textContent = item.subtitle;

        textWrap.appendChild(titleEl);
        textWrap.appendChild(subEl);

        const badgeEl = document.createElement('span');
        badgeEl.className = 'cmd-item-badge';
        badgeEl.textContent = item.badge;

        btn.appendChild(iconWrap);
        btn.appendChild(textWrap);
        btn.appendChild(badgeEl);

        btn.addEventListener('pointerenter', function () {
          activeIndex = idx;
          updateActiveOption(false);
        });

        btn.addEventListener('click', function () {
          executeItem(item);
        });

        frag.appendChild(btn);
      });

      resultsEl.appendChild(frag);
      updateActiveOption(false);
    }

    function openPalette() {
      if (dialog.open) return;
      renderResults('');
      dialog.showModal();
      input.focus();
    }

    if (openBtn) {
      openBtn.addEventListener('click', openPalette);
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        dialog.close('cancel');
      });
    }

    input.addEventListener('input', function () {
      renderResults(input.value);
    });

    dialog.addEventListener('keydown', function (e) {
      if (!filteredItems.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex += 1;
        updateActiveOption(true);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex -= 1;
        updateActiveOption(true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        activeIndex = 0;
        updateActiveOption(true);
      } else if (e.key === 'End') {
        e.preventDefault();
        activeIndex = filteredItems.length - 1;
        updateActiveOption(true);
      } else if (e.key === 'Enter') {
        if (document.activeElement === closeBtn) return;
        e.preventDefault();
        executeItem(filteredItems[activeIndex]);
      }
    });

    // Global Ctrl+K / Cmd+K shortcut
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialog.open) {
          dialog.close('shortcut');
        } else {
          openPalette();
        }
      }
    });

    BariHub.CommandPalette = {
      open: openPalette,
      close: function () {
        if (dialog.open) dialog.close();
      }
    };
  }

  document.addEventListener('DOMContentLoaded', initCommandPalette);
})(window);
