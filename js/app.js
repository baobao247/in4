(function (global) {
  'use strict';

  const BariHub = (global.BariHub = global.BariHub || {});

  document.addEventListener('DOMContentLoaded', function () {
    const Utils = BariHub.Utils;
    const reducedMotionQuery = global.matchMedia
      ? global.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
    const isReducedMotion = function () {
      return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
    };

    // 1. Avatar Fallback (no inline onerror attribute)
    const avatarImg = document.getElementById('profileAvatar');
    if (avatarImg) {
      let fallbackTried = false;
      avatarImg.addEventListener('error', function () {
        if (fallbackTried) return;
        fallbackTried = true;
        avatarImg.src = '1000183171.png';
      });
    }

    // 2. Email Copy Button with Mailto Fallback & Debounced Toast
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn && Utils) {
      copyEmailBtn.addEventListener('click', function () {
        const email = copyEmailBtn.getAttribute('data-email') || 'zsbao40@gmail.com';
        Utils.copyEmail(email);
      });
    }

    // 3. Dynamic Vietnam (UTC+7) Birthday Age for 2405 — Dương Gia Bảo (24/05/2008)
    if (Utils && Utils.getVietnamBirthdayAge) {
      const baoAge = Utils.getVietnamBirthdayAge(2008, 5, 24);
      const ageSub = document.getElementById('baoUpcomingAge');
      const ageDesc = document.getElementById('baoDescAge');
      const ageTag = document.getElementById('baoAgeTag');
      if (ageSub) ageSub.textContent = String(baoAge);
      if (ageDesc) ageDesc.textContent = String(baoAge);
      if (ageTag) ageTag.textContent = '#tuổi ' + baoAge;
    }

    // 4. Accessible WAI-ARIA Tab Switcher (history.replaceState, Arrow keys)
    const tabList = document.getElementById('viewSwitchTabs');
    const tabProjects = document.getElementById('viewTabProjects');
    const tabIndividual = document.getElementById('viewTabIndividual');
    const sectionProjects = document.getElementById('sectionProjects');
    const sectionIndividual = document.getElementById('sectionIndividual');
    const tabs = [tabProjects, tabIndividual].filter(Boolean);

    function replaceUrlHash(hashValue) {
      try {
        if (global.history && typeof global.history.replaceState === 'function') {
          const base = global.location.pathname + global.location.search + hashValue;
          global.history.replaceState(null, '', base);
        }
      } catch (_err) {
        // Fallback ignored in restricted sandboxes
      }
    }

    function switchView(viewName, updateUrl) {
      const isIndiv = viewName === 'individual';

      if (tabProjects) {
        tabProjects.classList.toggle('active', !isIndiv);
        tabProjects.setAttribute('aria-selected', isIndiv ? 'false' : 'true');
        tabProjects.setAttribute('tabindex', isIndiv ? '-1' : '0');
      }
      if (tabIndividual) {
        tabIndividual.classList.toggle('active', isIndiv);
        tabIndividual.setAttribute('aria-selected', isIndiv ? 'true' : 'false');
        tabIndividual.setAttribute('tabindex', isIndiv ? '0' : '-1');
      }

      if (sectionProjects) {
        sectionProjects.classList.toggle('active', !isIndiv);
        sectionProjects.hidden = isIndiv;
      }
      if (sectionIndividual) {
        sectionIndividual.classList.toggle('active', isIndiv);
        sectionIndividual.hidden = !isIndiv;
        if (isIndiv) {
          sectionIndividual.querySelectorAll('.reveal').forEach(function (el) {
            el.classList.add('in-view');
          });
        }
      }

      if (updateUrl) {
        replaceUrlHash(isIndiv ? '#individual' : '#project');
      }
    }

    if (tabProjects) {
      tabProjects.addEventListener('click', function () {
        switchView('project', true);
      });
    }
    if (tabIndividual) {
      tabIndividual.addEventListener('click', function () {
        switchView('individual', true);
      });
    }

    if (tabList && tabs.length > 1) {
      tabList.addEventListener('keydown', function (e) {
        const currentIdx = tabs.indexOf(document.activeElement);
        if (currentIdx === -1) return;

        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;

        if (nextIdx !== -1) {
          e.preventDefault();
          const targetTab = tabs[nextIdx];
          targetTab.focus();
          switchView(targetTab.getAttribute('data-view') || 'project', true);
        }
      });
    }

    function syncViewFromHash() {
      const hash = (global.location.hash || '').toLowerCase();
      if (hash === '#individual' || hash === '#memories' || hash === '#bday') {
        switchView('individual', false);
      } else {
        switchView('project', false);
      }
    }

    global.addEventListener('hashchange', syncViewFromHash);
    syncViewFromHash();

    // 5. Category Filter & Diacritic-Insensitive Multi-Token Live Search
    const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const searchKbd = document.getElementById('searchKbdHint');
    const projectGrid = document.getElementById('projectGrid');
    const cards = Array.from(document.querySelectorAll('#projectGrid .project-card'));
    const flagship = document.getElementById('flagshipOxist');
    const emptyMsg = document.getElementById('emptyMsg');
    const resetFilterBtn = document.getElementById('resetFilterBtn');
    const counterBadge = document.getElementById('badgeProjectCount');
    const liveRegion = document.getElementById('searchLiveRegion');

    const oxistCategories = ['all', 'tools', 'games'];
    const oxistHaystack = [
      flagship ? flagship.textContent : '',
      'oxist baofish 1.4 stockfish 19 chess co vua ai engine c++ python pyside6 premove pwsp v3 puzzle d22 chrome mv3 studio flagship tools games cong cu'
    ].join(' ');

    const cardMeta = cards.map(function (card) {
      return {
        el: card,
        category: card.getAttribute('data-category') || 'tools',
        haystack: card.textContent || ''
      };
    });

    let activeCategory = 'all';
    let liveAnnounceTimer = null;

    function announceFilterStatus(totalVisible, query) {
      if (!liveRegion) return;
      if (liveAnnounceTimer) clearTimeout(liveAnnounceTimer);
      liveAnnounceTimer = setTimeout(function () {
        if (totalVisible === 0) {
          liveRegion.textContent = 'Không tìm thấy sản phẩm nào khớp với bộ lọc hiện tại.';
        } else if (query) {
          liveRegion.textContent = 'Hiển thị ' + totalVisible + ' sản phẩm khớp với "' + query + '".';
        } else {
          liveRegion.textContent = 'Đang hiển thị ' + totalVisible + ' sản phẩm.';
        }
      }, 220);
    }

    function updateFilterCounts(query) {
      const counts = { all: 0, tools: 0, study: 0, games: 0 };
      const oxistMatchesQuery = Utils ? Utils.matchesTokens(oxistHaystack, query) : true;

      if (oxistMatchesQuery) {
        counts.all += 1;
        counts.tools += 1;
        counts.games += 1;
      }

      cardMeta.forEach(function (item) {
        const match = Utils ? Utils.matchesTokens(item.haystack, query) : true;
        if (match) {
          counts.all += 1;
          if (Object.prototype.hasOwnProperty.call(counts, item.category)) {
            counts[item.category] += 1;
          }
        }
      });

      document.querySelectorAll('.filter-count[data-count-for]').forEach(function (badge) {
        const key = badge.getAttribute('data-count-for');
        if (key && Object.prototype.hasOwnProperty.call(counts, key)) {
          badge.textContent = String(counts[key]);
        }
      });
    }

    function filterProjects(shouldAnnounce) {
      const rawQuery = searchInput ? searchInput.value.trim() : '';
      let visibleCards = 0;

      if (clearSearchBtn) {
        clearSearchBtn.hidden = !rawQuery;
      }
      if (searchKbd) {
        searchKbd.hidden = Boolean(rawQuery);
      }

      cardMeta.forEach(function (item) {
        const matchesCat = activeCategory === 'all' || item.category === activeCategory;
        const matchesQuery = Utils ? Utils.matchesTokens(item.haystack, rawQuery) : true;
        const visible = matchesCat && matchesQuery;
        item.el.hidden = !visible;
        if (visible) visibleCards += 1;
      });

      // Oxist visibility strictly respects BOTH category AND search query
      const oxistMatchesCat = oxistCategories.indexOf(activeCategory) !== -1;
      const oxistMatchesQuery = Utils ? Utils.matchesTokens(oxistHaystack, rawQuery) : true;
      const showOxist = oxistMatchesCat && oxistMatchesQuery;

      if (flagship) {
        flagship.hidden = !showOxist;
      }

      const totalVisible = visibleCards + (showOxist ? 1 : 0);

      if (projectGrid) {
        projectGrid.dataset.visibleCount = visibleCards <= 3 ? String(visibleCards) : 'many';
      }

      if (emptyMsg) {
        emptyMsg.hidden = totalVisible !== 0;
      }

      if (counterBadge) {
        counterBadge.textContent = String(totalVisible);
      }

      updateFilterCounts(rawQuery);

      if (shouldAnnounce) {
        announceFilterStatus(totalVisible, rawQuery);
      }
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) {
          const isCurrent = b === btn;
          b.classList.toggle('active', isCurrent);
          b.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
        });
        activeCategory = btn.getAttribute('data-category') || 'all';
        filterProjects(true);
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        filterProjects(true);
      });
    }

    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener('click', function () {
        searchInput.value = '';
        searchInput.focus();
        filterProjects(true);
      });
    }

    if (resetFilterBtn) {
      resetFilterBtn.addEventListener('click', function () {
        activeCategory = 'all';
        filterBtns.forEach(function (b) {
          const isAll = b.getAttribute('data-category') === 'all';
          b.classList.toggle('active', isAll);
          b.setAttribute('aria-pressed', isAll ? 'true' : 'false');
        });
        if (searchInput) searchInput.value = '';
        filterProjects(true);
        if (searchInput) searchInput.focus();
      });
    }

    // Keyboard shortcut: '/' focuses live search; 'Escape' clears search
    document.addEventListener('keydown', function (e) {
      const cmdDialog = document.getElementById('cmdPalette');
      if (cmdDialog && cmdDialog.open) return;

      const activeTag = document.activeElement ? document.activeElement.tagName : '';
      const isEditing =
        activeTag === 'INPUT' ||
        activeTag === 'TEXTAREA' ||
        (document.activeElement && document.activeElement.isContentEditable);

      if (
        e.key === '/' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !isEditing &&
        sectionProjects &&
        !sectionProjects.hidden &&
        searchInput
      ) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === 'Escape' && document.activeElement === searchInput) {
        if (searchInput.value) {
          searchInput.value = '';
          filterProjects(true);
        }
        searchInput.blur();
      }
    });

    // Run initial filter sync
    filterProjects(false);

    // 6. Smart Local Link Rewriter (file:/// & localhost parent folder)
    if (Utils && Utils.isLocalParentEnv()) {
      document.querySelectorAll('a[href^="https://baobao247.github.io/"]').forEach(function (a) {
        const rewritten = Utils.rewriteProjectUrl(a.href);
        if (rewritten !== a.href) {
          a.href = rewritten;
          const baseTitle = (a.getAttribute('title') || '').trim();
          a.setAttribute(
            'title',
            baseTitle ? baseTitle + ' (Phiên bản cục bộ)' : 'Mở phiên bản cục bộ'
          );
        }
      });
    }

    // 7. Subtle Cursor-Tracking Spotlight Border (desktop pointer + motion allowed)
    const supportsHover = global.matchMedia
      ? global.matchMedia('(hover: hover) and (pointer: fine)').matches
      : false;
    if (supportsHover && !isReducedMotion()) {
      document.querySelectorAll('.bento-spotlight').forEach(function (card) {
        let rafId = 0;
        let lastX = 0;
        let lastY = 0;
        card.addEventListener('pointermove', function (e) {
          const rect = card.getBoundingClientRect();
          lastX = e.clientX - rect.left;
          lastY = e.clientY - rect.top;
          if (!rafId) {
            rafId = global.requestAnimationFrame(function () {
              card.style.setProperty('--mx', lastX.toFixed(1) + 'px');
              card.style.setProperty('--my', lastY.toFixed(1) + 'px');
              rafId = 0;
            });
          }
        });
      });
    }

    // 8. Scroll Reveal (IntersectionObserver)
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in global && !isReducedMotion()) {
      const io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach(function (el) {
        io.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('in-view');
      });
    }

    // 9. Back to Top Button
    const btt = document.getElementById('backToTop');
    if (btt) {
      const onScroll = function () {
        btt.classList.toggle('show', global.scrollY > 360);
      };
      global.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      btt.addEventListener('click', function () {
        global.scrollTo({
          top: 0,
          behavior: isReducedMotion() ? 'auto' : 'smooth'
        });
      });
    }

    // 10. Safe Service Worker Registration (HTTPS & localhost only, never file:///)
    const isSecureOrigin =
      global.location.protocol === 'https:' ||
      global.location.hostname === 'localhost' ||
      global.location.hostname === '127.0.0.1';
    if (isSecureOrigin && 'serviceWorker' in navigator) {
      global.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () {
          // Graceful no-op when SW cannot register
        });
      });
    }

    BariHub.App = {
      switchView: switchView,
      filterProjects: filterProjects
    };
  });
})(window);
