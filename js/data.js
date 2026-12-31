(function (global) {
  'use strict';

  const BariHub = (global.BariHub = global.BariHub || {});

  let toastTimer = null;

  function normalizeVi(str) {
    if (!str) return '';
    return String(str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'd')
      .toLowerCase()
      .trim();
  }

  function matchesTokens(haystack, query) {
    const cleanQuery = normalizeVi(query);
    if (!cleanQuery) return true;
    const normalizedHaystack = normalizeVi(haystack);
    const tokens = cleanQuery.split(/\s+/).filter(Boolean);
    return tokens.every(function (token) {
      return normalizedHaystack.indexOf(token) !== -1;
    });
  }

  function isLocalParentEnv() {
    const proto = global.location.protocol;
    if (proto === 'file:') return true;
    const host = global.location.hostname;
    const isLocalHost = host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
    if (!isLocalHost) return false;
    return /(^|\/)in4(\/|$)/i.test(global.location.pathname || '');
  }

  function rewriteProjectUrl(url) {
    if (!url || !isLocalParentEnv()) return url;
    const match = String(url).match(/^https:\/\/baobao247\.github\.io\/([^\/]+)\/?$/i);
    if (match && match[1]) {
      return '../' + match[1] + '/index.html';
    }
    return url;
  }

  function getVietnamDateParts(date) {
    const now = date || new Date();
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Ho_Chi_Minh',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).formatToParts(now);
      const map = {};
      parts.forEach(function (p) {
        if (p.type !== 'literal') map[p.type] = parseInt(p.value, 10);
      });
      if (map.year && map.month && map.day) {
        return { year: map.year, month: map.month, day: map.day };
      }
    } catch (_err) {
      // Fallback to UTC+7 offset calculation
    }
    const vnDate = new Date(now.getTime() + 7 * 3600000);
    return {
      year: vnDate.getUTCFullYear(),
      month: vnDate.getUTCMonth() + 1,
      day: vnDate.getUTCDate()
    };
  }

  function getVietnamBirthdayAge(birthYear, birthMonth, birthDay, refDate) {
    const today = getVietnamDateParts(refDate);
    const passedThisYear =
      today.month > birthMonth ||
      (today.month === birthMonth && today.day > birthDay);
    const targetYear = passedThisYear ? today.year + 1 : today.year;
    return targetYear - birthYear;
  }

  function showToast(message) {
    const toast = document.getElementById('copyToast');
    if (!toast) return;
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
      toastTimer = null;
    }, 2400);
  }

  function fallbackCopyText(text) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      ta.style.pointerEvents = 'none';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_err) {
      return false;
    }
  }

  function copyEmail(email) {
    const address = email || 'zsbao40@gmail.com';
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(address).then(
        function () {
          showToast('Đã sao chép email ' + address + ' vào bộ nhớ tạm!');
        },
        function () {
          if (fallbackCopyText(address)) {
            showToast('Đã sao chép email ' + address + ' vào bộ nhớ tạm!');
          } else {
            global.location.href = 'mailto:' + address;
          }
        }
      );
      return;
    }
    if (fallbackCopyText(address)) {
      showToast('Đã sao chép email ' + address + ' vào bộ nhớ tạm!');
    } else {
      global.location.href = 'mailto:' + address;
    }
  }

  const CATALOG = [
    // Flagship & Web Apps (9)
    {
      id: 'oxist',
      group: 'Dự Án & Tiện Ích',
      title: 'Oxist · BaoFish 1.4',
      subtitle: 'Chess AI & Tactical Studio (v30112026) — GitHub',
      url: 'https://github.com/baobao247/oxist',
      badge: 'Flagship',
      icon: 'crown',
      keywords: 'oxist baofish 1.4 stockfish 19 chess co vua ai engine c++ python pyside6 premove pwsp v3 puzzle d22 chrome mv3 studio flagship'
    },
    {
      id: 'fwrt',
      group: 'Dự Án & Tiện Ích',
      title: 'Fwrt — Flowchart Studio',
      subtitle: 'Thiết kế sơ đồ & flowchart trực quan chuẩn Figma',
      url: 'https://baobao247.github.io/fwrt/',
      badge: 'Featured',
      icon: 'workflow',
      keywords: 'fwrt flowchart diagram smart guides canvas png undo redo client-side cong cu tools'
    },
    {
      id: 'zenpen',
      group: 'Dự Án & Tiện Ích',
      title: 'ZenPen — Vẽ Màn Hình (Rust)',
      subtitle: 'betatest004 · Laser liền mạch không chấm, phai C2 mượt, chụp nâng cao & orb kéo thả',
      url: 'https://github.com/baobao247/zenpen',
      badge: 'Flagship · Beta · New',
      icon: 'pen-tool',
      keywords: 'zenpen ve man hinh epic pen rust windows 11 desktop betatest004 flagship beta new spotlight kinh lup magnifier timer multi-page highlighter arrow evkey unikey auto fade head to tail laser screenshot'
    },
    {
      id: 'astraea',
      group: 'Dự Án & Tiện Ích',
      title: 'Astraea — Tarot 78 Lá',
      subtitle: 'Chiêm nghiệm Tarot cổ điển Rider-Waite-Smith 1909, pha trăng & nhật ký',
      url: 'https://baobao247.github.io/astraea/',
      badge: 'New',
      icon: 'moon',
      keywords: 'astraea tarot 78 la rider waite smith rws vu tru mat trang chiem nghiem nhat ky cong cu tools new'
    },
    {
      id: 'picdf',
      group: 'Dự Án & Tiện Ích',
      title: 'PicDF',
      subtitle: 'Gộp ảnh sang PDF ngay trên trình duyệt, đóng watermark',
      url: 'https://baobao247.github.io/picdf/',
      badge: 'Công cụ',
      icon: 'file-text',
      keywords: 'picdf pdf convert gop anh watermark bao mat client-side tools cong cu'
    },
    {
      id: 'wordcounter',
      group: 'Dự Án & Tiện Ích',
      title: 'Word Counter Pro',
      subtitle: 'Đếm từ, ký tự, UTF-8, STT & TTS tiếng Việt',
      url: 'https://baobao247.github.io/wordcounter/',
      badge: 'Công cụ',
      icon: 'align-left',
      keywords: 'word counter pro dem tu ky tu tieng viet find replace utf-8 stt tts van ban tools cong cu'
    },
    {
      id: 'flashcard',
      group: 'Dự Án & Tiện Ích',
      title: 'Flashcard Pro',
      subtitle: 'Học từ vựng thông minh lặp lại ngắt quãng (SRS)',
      url: 'https://baobao247.github.io/flashcard/',
      badge: 'Học tập',
      icon: 'brain',
      keywords: 'flashcard pro srs tu vung on tap hoc tap study the nho'
    },
    {
      id: 'tinhdiem',
      group: 'Dự Án & Tiện Ích',
      title: 'Tính Điểm Học Tập & THPT',
      subtitle: 'Tính GPA tín chỉ & xét tốt nghiệp THPT chuẩn 2025',
      url: 'https://baobao247.github.io/tinhdiem/',
      badge: 'Học tập',
      icon: 'calculator',
      keywords: 'tinh diem hoc tap gpa tin chi tot nghiep thpt xet tuyen dai hoc study'
    },
    {
      id: 'tracnghiem',
      group: 'Dự Án & Tiện Ích',
      title: 'Luyện Thi Trắc Nghiệm Pro',
      subtitle: 'Trích xuất DOCX/PDF, luyện tập Instant Feedback',
      url: 'https://baobao247.github.io/tracnghiem/',
      badge: 'Học tập',
      icon: 'list-checks',
      keywords: 'luyen thi trac nghiem pro quiz docx pdf instant feedback on luyen study hoc tap'
    },
    {
      id: 'pokerhe',
      group: 'Dự Án & Tiện Ích',
      title: "Poker Hold'em Pro",
      subtitle: "Texas Hold'em đấu bot AI, Win Equity & Outs Radar",
      url: 'https://baobao247.github.io/pokerhe/',
      badge: 'Game',
      icon: 'shield',
      keywords: 'poker holdem pro texas holdem win equity outs radar bot ai game giai tri'
    },
    {
      id: '3cao',
      group: 'Dự Án & Tiện Ích',
      title: 'Bài Cào Rix Pro (3 Cây)',
      subtitle: 'Vuốt nặn bài 3D cảm ứng, 4 bàn VIP & âm thanh sống động',
      url: 'https://baobao247.github.io/3cao/',
      badge: 'Game',
      icon: 'dices',
      keywords: 'bai cao rix pro 3 cay nan bai 3d game viet giai tri'
    },

    // Personal & Memories (1 active; 4409 temporarily hidden)
    {
      id: '2405',
      group: 'Cá Nhân & Kỷ Niệm',
      title: '2405 — Dương Gia Bảo',
      subtitle: 'Countdown & Life Memories · 24/05/2008',
      url: 'https://baobao247.github.io/2405/',
      badge: '24/05',
      icon: 'cake',
      keywords: '2405 duong gia bao sinh nhat countdown life metrics lofi player mic phao hoa ky niem ca nhan'
    },
    /* TEMPORARILY HIDDEN: 4409
    {
      id: '4409',
      group: 'Cá Nhân & Kỷ Niệm',
      title: '4409 — Nguyễn Thị Tường Vy',
      subtitle: 'Bun • Kim Phụng · Happy Birthday Countdown · 04/04/2009',
      url: 'https://baobao247.github.io/4409/',
      badge: '04/04',
      icon: 'gift',
      keywords: '4409 nguyen thi tuong vy bun kim phung cong chua sinh nhat countdown kawaii party confetti ky niem ca nhan'
    },
    */

    // Quick Actions & Socials
    {
      id: 'action-copy-email',
      group: 'Thao Tác Nhanh & Liên Hệ',
      title: 'Sao chép Email liên hệ',
      subtitle: 'zsbao40@gmail.com',
      action: 'copy-email',
      badge: 'Copy',
      icon: 'mail',
      keywords: 'email mail lien he contact copy sao chep zsbao40 gmail'
    },
    {
      id: 'action-toggle-theme',
      group: 'Thao Tác Nhanh & Liên Hệ',
      title: 'Đổi giao diện Sáng / Tối',
      subtitle: 'Tự động đồng bộ & hoàn nguyên theo hệ thống',
      action: 'toggle-theme',
      badge: 'Theme',
      icon: 'contrast',
      keywords: 'theme dark light sang toi giao dien che do he thong'
    },
    {
      id: 'action-tab-projects',
      group: 'Thao Tác Nhanh & Liên Hệ',
      title: 'Xem tab Dự Án & Tiện Ích',
      subtitle: 'Chuyển đến danh mục Flagship Oxist & 10 Ứng Dụng',
      action: 'tab-project',
      badge: 'Tab',
      icon: 'layers',
      keywords: 'tab du an tien ich project apps flagship'
    },
    {
      id: 'action-tab-individual',
      group: 'Thao Tác Nhanh & Liên Hệ',
      title: 'Xem tab Cá Nhân & Kỷ Niệm',
      subtitle: 'Chuyển đến không gian sinh nhật 2405',
      action: 'tab-individual',
      badge: 'Tab',
      icon: 'heart',
      keywords: 'tab ca nhan ky niem individual memories birthday 2405'
    },
    {
      id: 'social-github',
      group: 'Thao Tác Nhanh & Liên Hệ',
      title: 'GitHub — @baobao247',
      subtitle: 'https://github.com/baobao247',
      url: 'https://github.com/baobao247',
      badge: 'Social',
      icon: 'github',
      keywords: 'github code source repo baobao247 social'
    },
    {
      id: 'social-facebook',
      group: 'Thao Tác Nhanh & Liên Hệ',
      title: 'Facebook — Dương Gia Bảo',
      subtitle: 'https://www.facebook.com/dgb.giabao',
      url: 'https://www.facebook.com/dgb.giabao',
      badge: 'Social',
      icon: 'facebook',
      keywords: 'facebook fb dgb giabao social lien he'
    },
    {
      id: 'social-linkedin',
      group: 'Thao Tác Nhanh & Liên Hệ',
      title: 'LinkedIn — Gia Bảo Dương',
      subtitle: 'Hồ sơ nghề nghiệp LinkedIn',
      url: 'https://www.linkedin.com/in/gia-b%E1%BA%A3o-d%C6%B0%C6%A1ng-669271446',
      badge: 'Social',
      icon: 'linkedin',
      keywords: 'linkedin cv profile nghe nghiep social'
    }
  ];

  BariHub.Utils = {
    normalizeVi: normalizeVi,
    matchesTokens: matchesTokens,
    isLocalParentEnv: isLocalParentEnv,
    rewriteProjectUrl: rewriteProjectUrl,
    getVietnamDateParts: getVietnamDateParts,
    getVietnamBirthdayAge: getVietnamBirthdayAge,
    showToast: showToast,
    copyEmail: copyEmail
  };

  BariHub.CATALOG = CATALOG;
})(window);
