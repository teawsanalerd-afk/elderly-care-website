/* ==========================================================================
   Kitwichan Life Care (กิจวิจารณ์ไลฟ์แคร์) — Main Interactive Script
   Handles: Config binding, TH/EN i18n, Mobile Nav, Package Planner,
            Gallery Filter & Lightbox, FAQ Accordion, Visit Form
   ========================================================================== */

(function () {
  'use strict';

  const cfg = window.SITE_CONFIG || {};
  let currentLang = localStorage.getItem('kitwijan_lang') || 'th';

  /* 1. Apply Centralized Config to DOM */
  function applySiteConfig() {
    const c = cfg.contact || {};
    document.querySelectorAll('[data-config="phone"]').forEach((el) => {
      el.textContent = c.phoneDisplay || '';
      if (el.tagName === 'A' && c.phoneHref) el.setAttribute('href', c.phoneHref);
    });
    document.querySelectorAll('[data-config="hotline"]').forEach((el) => {
      if (el.classList.contains('quick-fab__btn--call')) {
        el.textContent = (currentLang === 'en' ? 'Call ' : 'โทร ') + (c.phoneDisplay || '');
        if (el.tagName === 'A' && c.phoneHref) el.setAttribute('href', c.phoneHref);
      } else {
        el.textContent = c.hotlineDisplay || '';
        if (el.tagName === 'A' && c.hotlineHref) el.setAttribute('href', c.hotlineHref);
      }
    });
    document.querySelectorAll('[data-config="phones-all"]').forEach((el) => {
      el.textContent = c.phonesCombined || '';
    });
    document.querySelectorAll('[data-config="line"]').forEach((el) => {
      if (el.classList.contains('quick-fab__btn--line')) {
        el.textContent = currentLang === 'en' ? 'LINE: ' + (c.lineId || '') : 'LINE ' + (c.lineId || '');
      } else {
        el.textContent = c.lineId || '';
      }
      if (el.tagName === 'A' && c.lineUrl) el.setAttribute('href', c.lineUrl);
    });
    document.querySelectorAll('[data-config="email"]').forEach((el) => {
      el.textContent = c.email || '';
      if (el.tagName === 'A' && c.email) el.setAttribute('href', `mailto:${c.email}`);
    });
    document.querySelectorAll('[data-config="facebook"]').forEach((el) => {
      el.textContent = c.facebookName || '';
      if (el.tagName === 'A' && c.facebookUrl) el.setAttribute('href', c.facebookUrl);
    });
    document.querySelectorAll('[data-config="website"]').forEach((el) => {
      el.textContent = c.website || '';
      if (el.tagName === 'A' && c.website) el.setAttribute('href', c.website);
    });
    document.querySelectorAll('[data-config="address"]').forEach((el) => {
      el.textContent = currentLang === 'en' ? c.addressEn : c.addressTh;
    });
    document.querySelectorAll('[data-config="hours"]').forEach((el) => {
      el.textContent = currentLang === 'en' ? c.visitingHoursEn : c.visitingHoursTh;
    });
  }

  /* 2. Bilingual TH / EN Engine */
  function cacheOriginalThai() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (!el.dataset.thHtml) {
        el.dataset.thHtml = el.innerHTML;
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      if (!el.dataset.thPlaceholder) {
        el.dataset.thPlaceholder = el.getAttribute('placeholder') || '';
      }
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'th';
    localStorage.setItem('kitwijan_lang', currentLang);
    document.documentElement.lang = currentLang;

    const dict = window.I18N_EN || {};
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (currentLang === 'en' && dict[key]) {
        el.innerHTML = dict[key];
      } else if (el.dataset.thHtml) {
        el.innerHTML = el.dataset.thHtml;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (currentLang === 'en' && dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      } else if (el.dataset.thPlaceholder) {
        el.setAttribute('placeholder', el.dataset.thPlaceholder);
      }
    });

    document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
    });

    applySiteConfig();
    if (typeof window.renderEstimator === 'function') {
      window.renderEstimator();
    }
  }

  function initLanguageSwitcher() {
    cacheOriginalThai();
    document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });
    applyLanguage(currentLang);
  }

  /* 3. Sticky Header & Mobile Navigation */
  function initNavigation() {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.nav__toggle');
    const links = document.querySelector('.nav__links');

    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (toggle && links) {
      toggle.addEventListener('click', () => {
        const open = links.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
      links.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => links.classList.remove('is-open'));
      });
    }
  }

  /* 4. Scroll Reveal Animation */
  function initReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* 5. Package & Rate Planner (rooms.html) */
  function initEstimator() {
    const root = document.getElementById('cost-estimator-widget');
    if (!root || !cfg.pricing) return;

    const roomWrap = document.getElementById('est-rooms');
    const levelWrap = document.getElementById('est-levels');
    const addonWrap = document.getElementById('est-addons');
    const totalEl = document.getElementById('est-total');
    const breakdownEl = document.getElementById('est-breakdown');
    const bookLink = document.getElementById('est-book-link');

    const state = {
      roomId: cfg.pricing.rooms[0].id,
      levelId: cfg.pricing.careLevels[0].id,
      checkedAmenities: new Set(['ac', 'heater', 'medical']),
    };

    const formatTHB = (num) => new Intl.NumberFormat('th-TH').format(num);

    function render() {
      const isEn = currentLang === 'en';

      roomWrap.innerHTML = cfg.pricing.rooms
        .map(
          (r) => `
          <button type="button" class="option-pill ${state.roomId === r.id ? 'is-selected' : ''}" data-room="${r.id}">
            <span class="option-pill__name">${isEn ? r.nameEn : r.nameTh}</span>
            <span class="option-pill__price tabular-nums">${isEn ? r.priceNoteEn : r.priceNoteTh}</span>
          </button>`
        )
        .join('');

      levelWrap.innerHTML = cfg.pricing.careLevels
        .map(
          (lvl) => `
          <button type="button" class="option-pill ${state.levelId === lvl.id ? 'is-selected' : ''}" data-level="${lvl.id}">
            <span class="option-pill__name">${isEn ? lvl.nameEn : lvl.nameTh}</span>
            <span class="option-pill__price">${isEn ? lvl.noteEn : lvl.noteTh}</span>
          </button>`
        )
        .join('');

      addonWrap.innerHTML = (cfg.pricing.amenities || [])
        .map(
          (am) => `
          <label class="addon-item">
            <span class="addon-item__left">
              <input type="checkbox" data-amenity="${am.id}" ${state.checkedAmenities.has(am.id) ? 'checked' : ''} />
              <span>${isEn ? am.nameEn : am.nameTh}</span>
            </span>
            <strong style="color: var(--teal-700); font-size: 0.85rem;">${isEn ? 'Available' : 'มีให้บริการ'}</strong>
          </label>`
        )
        .join('');

      const selectedRoom = cfg.pricing.rooms.find((r) => r.id === state.roomId) || cfg.pricing.rooms[0];
      const selectedLevel = cfg.pricing.careLevels.find((l) => l.id === state.levelId) || cfg.pricing.careLevels[0];

      if (selectedRoom.isQuote || selectedRoom.basePrice == null) {
        totalEl.textContent = isEn ? 'Inquire for Rate' : 'สอบถามเพิ่มเติม';
      } else {
        const prefix = isEn ? 'From ' : 'เริ่มต้น ';
        const suffix = selectedRoom.id === 'daily-care'
          ? (isEn ? ' THB (700/day)' : ' บาท (700/วัน)')
          : (isEn ? ' THB / mo' : ' บาท/เดือน');
        totalEl.textContent = `${prefix}${formatTHB(selectedRoom.basePrice)}${suffix}`;
      }

      const rows = [
        `<li><span>${isEn ? 'Selected Room' : 'ประเภทห้องพัก'}</span><strong>${isEn ? selectedRoom.nameEn : selectedRoom.nameTh}</strong></li>`,
        `<li><span>${isEn ? 'Care Needs' : 'ลักษณะอาการ'}</span><strong>${isEn ? selectedLevel.noteEn : selectedLevel.noteTh}</strong></li>`,
        `<li><span>${isEn ? 'Contact Tel' : 'โทรสอบถาม'}</span><strong>093-228-6141 / 062-915-4661</strong></li>`,
      ];
      breakdownEl.innerHTML = rows.join('');

      if (bookLink) {
        const params = new URLSearchParams({
          room: isEn ? selectedRoom.nameEn : selectedRoom.nameTh,
          estimate: isEn ? selectedRoom.priceNoteEn : selectedRoom.priceNoteTh,
        });
        bookLink.setAttribute('href', `contact.html?${params.toString()}`);
      }

      roomWrap.querySelectorAll('[data-room]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.roomId = btn.dataset.room;
          render();
        });
      });
      levelWrap.querySelectorAll('[data-level]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.levelId = btn.dataset.level;
          render();
        });
      });
      addonWrap.querySelectorAll('[data-amenity]').forEach((chk) => {
        chk.addEventListener('change', () => {
          if (chk.checked) state.checkedAmenities.add(chk.dataset.amenity);
          else state.checkedAmenities.delete(chk.dataset.amenity);
          render();
        });
      });
    }

    window.renderEstimator = render;
    render();
  }

  /* 6. Gallery Filter & Lightbox (facilities.html) */
  function initGallery() {
    const filterBtns = document.querySelectorAll('[data-filter]');
    const items = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');

    if (filterBtns.length && items.length) {
      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const cat = btn.dataset.filter;
          filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
          items.forEach((item) => {
            const match = cat === 'all' || item.dataset.category === cat;
            item.classList.toggle('is-hidden', !match);
          });
        });
      });
    }

    if (lightbox && items.length) {
      const lbImg = document.getElementById('lightbox-img');
      const lbTitle = document.getElementById('lightbox-title');
      const lbDesc = document.getElementById('lightbox-desc');
      const closeBtn = document.getElementById('lightbox-close');

      items.forEach((item) => {
        item.addEventListener('click', () => {
          const img = item.querySelector('img');
          const title = item.querySelector('.gallery-item__title');
          const sub = item.querySelector('.gallery-item__sub');
          if (img && lbImg) lbImg.src = img.src;
          if (title && lbTitle) lbTitle.textContent = title.textContent;
          if (sub && lbDesc) lbDesc.textContent = sub.textContent;
          lightbox.classList.add('is-open');
        });
      });

      const close = () => lightbox.classList.remove('is-open');
      if (closeBtn) closeBtn.addEventListener('click', close);
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) close();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') close();
      });
    }
  }

  /* 7. FAQ Accordion */
  function initFaq() {
    document.querySelectorAll('.faq-item__btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.contains('is-open');
        document.querySelectorAll('.faq-item').forEach((other) => other.classList.remove('is-open'));
        if (!isOpen) item.classList.add('is-open');
      });
    });
  }

  /* 8. Visit & Inquiry Form (contact.html) */
  function initVisitForm() {
    const form = document.getElementById('visit-form');
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const roomField = document.getElementById('visit-room');
    const noteField = document.getElementById('visit-notes');

    if (params.get('room') && roomField) {
      const targetVal = params.get('room');
      Array.from(roomField.options).forEach((opt) => {
        if (opt.value && targetVal.toLowerCase().includes(opt.value.toLowerCase())) {
          opt.selected = true;
        }
      });
    }
    if (params.get('estimate') && noteField) {
      noteField.value = `สอบถามข้อมูลจากหน้าห้องพัก: ${params.get('room') || ''} (${params.get('estimate')})`;
    }

    const alertBox = document.getElementById('form-alert');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const name = document.getElementById('visit-name').value.trim();
      const phone = document.getElementById('visit-phone').value.trim();
      const date = document.getElementById('visit-date').value;
      const refCode = `KWJ-${Math.floor(100000 + Math.random() * 900000)}`;

      if (alertBox) {
        alertBox.innerHTML =
          currentLang === 'en'
            ? `<strong>Inquiry Recorded (${refCode})</strong><br>Thank you, ${name}. For immediate response, please call <strong>093-228-6141</strong> or <strong>062-915-4661</strong>, or message LINE <strong>kitwichan_admin</strong> (${phone}${date ? ', preferred date: ' + date : ''}).`
            : `<strong>บันทึกคำขอนัดหมายเรียบร้อยแล้ว (รหัสอ้างอิง ${refCode})</strong><br>ขอบคุณคุณ ${name} สามารถติดต่อสอบถามด่วนได้ที่เบอร์ <strong>093-228-6141</strong> / <strong>062-915-4661</strong> หรือ LINE ID: <strong>kitwichan_admin</strong> (เบอร์ติดต่อกลับ ${phone}${date ? ' • วันที่สะดวก ' + date : ''})`;
        alertBox.classList.add('is-visible');
      }
      form.reset();
    });
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    initNavigation();
    initReveal();
    initEstimator();
    initGallery();
    initFaq();
    initVisitForm();
  });
})();
