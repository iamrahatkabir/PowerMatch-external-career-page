'use client';
// Page logic, ported from the original page's `class Component extends DCLogic`
// (legacy/site/index.html). Kept as a class component so behaviour stays identical:
// salary calculator, form validation + submit to /api/apply, A/B + multi-site
// layout, exit-intent popup, payslip lightbox, analytics events.
import { Component } from 'react';
import { track as vaTrack } from '@vercel/analytics';
import Template from './Template';
import { PM_SHARED } from '@/lib/content';
import { SITE_CONFIGS, VARIANT_COOKIE } from '@/lib/site';

export default class LandingPage extends Component {
  state = { successOpen: false, successCv: false, sales: 15, submitting: false, formStatus: '', statusKind: '', noCV: false, carouselIndex: 0, fab: false, openFace: -1, cx: '0px', co: 1, tr: 'transform 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.4s ease' };

  reelData() {
    // Shared source (lib/content.js). Danish captions.
    var reels = PM_SHARED.reels || [];
    return reels.map(function (r) { return { src: '/landing/assets/' + r.file, label: r.label }; });
  }

  fmtDKK(n) { return n.toLocaleString('da-DK') + ' DKK'; }

  // Normalise a LinkedIn URL: tolerate missing scheme / www, force https, and verify
  // the host is linkedin.com (or a *.linkedin.com subdomain). Returns { ok, url }.
  normalizeLinkedIn(raw) {
    let v = String(raw || '').trim();
    if (!v) return { ok: false };
    v = v.replace(/^https?:\/\//i, '').replace(/^\/+/, '');
    let host;
    try { host = new URL('https://' + v).hostname.toLowerCase(); } catch (_) { return { ok: false }; }
    const isLinkedIn = host === 'linkedin.com' || host.endsWith('.linkedin.com');
    return { ok: isLinkedIn, url: 'https://' + v };
  }

  // ---- live per-field validation (shared by the live listeners + onSubmit) ----
  // Danish, specific messages. `filter` sanitises input as it's typed; `test` returns
  // '' when valid or an actionable error string. Same rules drive both forms.
  pmRules() {
    if (this._pmRules) return this._pmRules;
    const reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const self = this;
    this._pmRules = {
      fullName: { test: (v) => String(v).trim().length < 2 ? 'Skriv dit fulde navn.' : '' },
      email: { test: (v) => { v = String(v).trim(); if (!v) return 'Indtast din email.'; return reEmail.test(v) ? '' : 'Indtast en gyldig email, f.eks. navn@firma.dk'; } },
      phone: {
        filter: (v) => String(v).replace(/[^\d+\-\s()]/g, ''), // digits, +, -, spaces, () only — no letters
        test: (v) => String(v).replace(/\D/g, '').length < 8 ? 'Indtast et gyldigt telefonnummer (min. 8 cifre).' : ''
      },
      age: { test: (v) => { const n = parseInt(v, 10); return (!String(v).trim() || isNaN(n) || n < 16 || n > 99) ? 'Indtast din alder (16–99).' : ''; } },
      salesExperience: { test: (v) => { const n = parseInt(v, 10); return (!String(v).trim() || isNaN(n) || n < 0 || n > 50) ? 'Indtast antal års erfaring (0–50).' : ''; } },
      resume: { test: (v, el) => (el && el.files && el.files.length) ? '' : 'Vedhæft dit CV.' },
      linkedin: { test: (v) => self.normalizeLinkedIn(v).ok ? '' : 'Indtast en gyldig LinkedIn-URL (linkedin.com/in/…).' }
    };
    return this._pmRules;
  }

  // Paint one field's state: a class on the input, plus a real error <span> under the
  // field carrying the message and linked to the input via aria-describedby (so screen
  // readers announce the specific error). The span is created lazily and only text is
  // mutated — never bound in the template — so React leaves it alone across re-renders.
  pmPaint(el, err, showValid) {
    if (!el) return;
    const isFile = el.type === 'file';
    const zone = isFile ? (el.closest('.pm-drop') || el) : el; // for CV, style the drop zone, not the hidden input
    zone.classList.toggle('pm-invalid', !!err);
    if (!isFile) el.classList.toggle('pm-valid', !err && !!showValid);
    el.setAttribute('aria-invalid', err ? 'true' : 'false');
    const wrap = (isFile && el.closest('.pm-drop')) ? el.closest('.pm-drop').parentElement : el.parentElement;
    if (!wrap) return;
    let span = wrap.querySelector(':scope > .pm-ferr');
    if (!span) {
      span = document.createElement('span');
      span.className = 'pm-ferr';
      if (el.id) { span.id = 'pm-err-' + el.id; el.setAttribute('aria-describedby', span.id); }
      wrap.appendChild(span);
    }
    span.textContent = err || '';
  }

  // After a successful send: form.reset() clears the values, but not what we painted on the DOM
  // ourselves (✓/error marks, the CV file name in the drop zone). Clear those too.
  pmClearForm(form) {
    if (!form) return;
    form.querySelectorAll('.pm-valid, .pm-invalid').forEach((el) => el.classList.remove('pm-valid', 'pm-invalid'));
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.setAttribute('aria-invalid', 'false'));
    form.querySelectorAll('.pm-ferr').forEach((s) => { s.textContent = ''; });
    form.querySelectorAll('.pm-drop').forEach((zone) => {
      zone.classList.remove('pm-has-file');
      const txt = zone.querySelector('.pm-drop-txt');
      if (txt) txt.removeAttribute('data-pm-file');
    });
  }

  // Validate one field element by its name. Returns true when valid.
  pmValidateEl(el) {
    if (!el || !el.name) return true;
    const R = this.pmRules()[el.name];
    if (!R) return true;
    const err = R.test(el.value, el);
    const hasVal = el.type === 'file' ? !!(el.files && el.files.length) : String(el.value).trim().length > 0;
    // Green check only on text-like fields (avoids overlapping number spinners / file button).
    const canCheck = ['text', 'email', 'tel', 'url'].indexOf(el.type) !== -1;
    this.pmPaint(el, err, !err && hasVal && canCheck);
    return !err;
  }

  // A/B test variant for this visitor. Resolved once and remembered:
  //   1) ?v=A|B in the URL (QA / forcing), else
  //   2) a previously stored bucket (localStorage), else
  //   3) a fresh random 50/50 assignment, which is then stored.
  // A = current page (control), B = culture-led.
  // Variant C (credibility-led) retired 2026-09-15 — it lost on qualified
  // conversion. Any stored 'C' (or ?v=C) is ignored and reassigned to A/B,
  // so no one keeps seeing C and the test is now a clean 2-way A vs B.
  // A/B variant for this visitor, resolved on the server (lib/site.js resolveVariant:
  // ?v= → cookie → random) and passed in as a prop so server and client HTML match.
  variantId() { return this.props.variant; }

  // ---- Multi-site: which of the 3 landing pages is this? Resolved once. ----
  // external.powermatch.dk (and salg.) = 'sales' (main), remotejob. = 'remote-sales',
  // remotehr. = 'remote-screening'. ?site=<key> overrides (preview / QA).
  // Which of the 3 landing pages this is, resolved on the server from ?site= / hostname
  // (lib/site.js resolveSiteId).
  siteId() { return this.props.siteId; }

  siteCfg() { return this.siteConfigs()[this.siteId()]; }

  siteConfigs() { return SITE_CONFIGS; }

  // Best-effort funnel analytics. Sends a custom event to Vercel Web Analytics,
  // auto-tagged with the visitor's test variant so conversion can be sliced A/B/C.
  // Wrapped so a missing/failed analytics script can NEVER affect the form.
  track(name, props) {
    try {
      var data = props || {};
      try { data = Object.assign({ variant: this.variantId(), site: this.siteId() }, data); } catch (_) {}
      vaTrack(name, data);
    } catch (_) {}
  }

  componentDidMount() {
    // Remember the server-assigned variant so the visitor keeps it on later visits.
    try { document.cookie = VARIANT_COOKIE + '=' + this.variantId() + '; path=/; max-age=31536000; samesite=lax'; } catch (_) {}
    try { localStorage.setItem(VARIANT_COOKIE, this.variantId()); } catch (_) {}

    // A/B/C: record the assignment once (Clarity tag for segmenting recordings/
    // heatmaps; a variant_assigned event as the per-variant visitor denominator).
    try {
      var v = this.variantId();
      if (typeof window !== 'undefined' && window.clarity) { try { window.clarity('set', 'variant', v); window.clarity('set', 'site', this.siteId()); } catch (_) {} }
      this.track('variant_assigned', {});
    } catch (_) {}

    this._scroll = () => { const cta = document.getElementById('cta-bottom'); const nearForm = cta && cta.getBoundingClientRect().top < window.innerHeight; const show = window.scrollY > 500 && !nearForm; if (show !== this.state.fab) this.setState({ fab: show }); };
    window.addEventListener('scroll', this._scroll, { passive: true });

    // form_start: fire once when the visitor first focuses any application field.
    this._onFocusIn = (ev) => {
      try {
        const t = ev.target;
        if (this._formStarted || !t || !t.name) return;
        if (['fullName', 'email', 'phone', 'age', 'salesExperience', 'linkedin'].indexOf(t.name) === -1) return;
        this._formStarted = true;
        this.track('form_start', { form: (t.id && t.id.indexOf('h-') === 0) ? 'hero' : 'bottom' });
      } catch (_) {}
    };
    document.addEventListener('focusin', this._onFocusIn);

    // Live per-field validation. Delegated on document so it also covers the CV /
    // LinkedIn inputs that <sc-if> toggles in and out. Strips letters from the phone
    // field as it's typed; validates each field on blur; and clears an error the
    // instant the value becomes valid (never introduces a NEW error mid-typing).
    this._pmInput = (ev) => {
      try {
        const el = ev.target; if (!el || !el.name) return;
        const R = this.pmRules()[el.name]; if (!R) return;
        if (R.filter && (el.type === 'tel' || el.type === 'text')) {
          const old = el.value, caret = el.selectionStart, next = R.filter(old);
          if (next !== old) {
            let removed = 0; for (let i = 0; i < caret; i++) { if (R.filter(old.charAt(i)) === '') removed++; }
            el.value = next; const pos = Math.max(0, caret - removed);
            try { el.setSelectionRange(pos, pos); } catch (_) {}
          }
        }
        if (this.state && this.state.statusKind === 'error') this.setState({ formStatus: '', statusKind: '' });
        if (el.classList.contains('pm-invalid')) { if (!R.test(el.value, el)) this.pmPaint(el, '', String(el.value).trim().length > 0 && ['text', 'email', 'tel', 'url'].indexOf(el.type) !== -1); }
        else if (el.classList.contains('pm-valid') && R.test(el.value, el)) el.classList.remove('pm-valid');
      } catch (_) {}
    };
    this._pmBlur = (ev) => {
      try {
        const el = ev.target; if (!el || !el.name || !this.pmRules()[el.name]) return;
        if (el.type !== 'tel' && el.type !== 'file') el.value = String(el.value).replace(/^\s+|\s+$/g, '');
        this.pmValidateEl(el);
      } catch (_) {}
    };
    this._pmChange = (ev) => {
      try {
        const el = ev.target;
        if (!el || el.type !== 'file' || el.name !== 'resume') return;
        const zone = el.closest('.pm-drop');
        const f = el.files && el.files[0];
        if (zone) {
          const txt = zone.querySelector('.pm-drop-txt');
          if (txt) { if (f) txt.setAttribute('data-pm-file', f.name); else txt.removeAttribute('data-pm-file'); }
          zone.classList.toggle('pm-has-file', !!f);
        }
        this.pmValidateEl(el);
      } catch (_) {}
    };
    // Drag-hover styling for the CV drop zone (the native input handles the real drop).
    this._pmDrag = (ev) => {
      const zone = ev.target && ev.target.closest ? ev.target.closest('.pm-drop') : null;
      if (!zone) return;
      if (ev.type === 'dragenter' || ev.type === 'dragover') zone.classList.add('pm-drag');
      else zone.classList.remove('pm-drag');
    };
    document.addEventListener('input', this._pmInput);
    document.addEventListener('focusout', this._pmBlur);
    document.addEventListener('change', this._pmChange);
    ['dragenter', 'dragover', 'dragleave', 'drop', 'dragend'].forEach((t) => document.addEventListener(t, this._pmDrag));

    // form_view: fire once when the bottom apply section scrolls into view.
    try {
      const target = document.getElementById('cta-bottom');
      if (target && 'IntersectionObserver' in window) {
        this._io = new IntersectionObserver((entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting && !this._formViewed) {
              this._formViewed = true;
              this.track('form_view', {});
              if (this._io) this._io.disconnect();
            }
          });
        }, { threshold: 0.3 });
        this._io.observe(target);
      }
    } catch (_) {}

    // Exit-intent popup: nudge the visitor to apply when they try to leave.
    // Shown at most once per session, never after a successful application.
    // Fully guarded — a failure here can never break the page.
    try {
      this._exitShown = false;
      const showExit = () => {
        try {
          if (this._exitShown) return;
          if (this.state && this.state.statusKind === 'success') return;
          try { if (sessionStorage.getItem('pm_exit_shown')) return; } catch (_) {}
          this._exitShown = true;
          try { sessionStorage.setItem('pm_exit_shown', '1'); } catch (_) {}
          const ov = document.createElement('div');
          ov.id = 'pm-exit-overlay';
          ov.style.cssText = 'position:fixed;inset:0;z-index:2000;background:rgba(16,24,40,0.60);display:flex;align-items:center;justify-content:center;padding:20px;opacity:0;transition:opacity 0.22s ease;';
          const avatars = ['/landing/assets/ba18088e.png','/landing/assets/7bfd4bba.jpg','/landing/assets/5514203e.jpg','/landing/assets/team-sylvester-eriksen.jpg','/landing/assets/team-maria-drejer-jensen.jpg'];
          const avatarHtml = avatars.map(function (s, i) { return '<img src="' + s + '" alt="" style="width:42px;height:42px;border-radius:50%;object-fit:cover;border:2.5px solid #fff;margin-left:' + (i === 0 ? '0' : '-13px') + ';box-shadow:0 1px 4px rgba(16,24,40,0.16);">'; }).join('');
          const check = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1F2223" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
          const benefit = function (text) { return '<div style="display:flex;align-items:center;gap:11px;"><span style="width:22px;height:22px;border-radius:50%;background:rgba(248,233,101,0.35);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">' + check + '</span><span style="font-family:Inter,sans-serif;font-size:14.5px;line-height:1.35;color:#344054;">' + text + '</span></div>'; };
          const star = '<svg width="14" height="14" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="#00B67A"></polygon></svg>';
          ov.innerHTML = '<div role="dialog" aria-modal="true" style="background:#fff;border-radius:20px;max-width:420px;width:100%;max-height:92vh;overflow-y:auto;box-shadow:0 30px 70px rgba(16,24,40,0.30);position:relative;transform:scale(0.96);transition:transform 0.24s cubic-bezier(0.22,1,0.36,1);">'
            + '<button id="pm-exit-close" aria-label="Luk" style="position:absolute;top:13px;right:15px;z-index:2;border:none;background:transparent;font-size:24px;line-height:1;color:#8A7E4A;cursor:pointer;">×</button>'
            + '<div style="background:#FCEFA8;border-radius:20px 20px 0 0;padding:28px 28px 22px;text-align:center;">'
              + '<div style="display:inline-flex;align-items:center;margin-bottom:16px;">' + avatarHtml + '<span style="width:42px;height:42px;border-radius:50%;background:#1F2223;color:#F8E965;border:2.5px solid #fff;margin-left:-13px;display:inline-flex;align-items:center;justify-content:center;font-family:Onest,sans-serif;font-weight:700;font-size:12px;box-shadow:0 1px 4px rgba(16,24,40,0.16);">+15</span></div>'
              + '<div style="font-family:Onest,sans-serif;font-weight:600;font-size:22px;line-height:1.2;letter-spacing:-0.01em;color:#1F2223;">Vent — dit nye hold venter</div>'
              + '<div style="font-family:Inter,sans-serif;font-size:14.5px;line-height:1.5;color:#6B6234;margin-top:8px;">Bliv en del af holdet på 20+ i hjertet af København. Det tager kun 2 minutter at søge.</div>'
            + '</div>'
            + '<div style="padding:22px 28px 24px;">'
              + '<div style="display:flex;flex-direction:column;gap:12px;margin-bottom:18px;">'
                + benefit('Fast grundløn + provision uden loft')
                + benefit('Oplæring fra dag ét & klar karrierevej')
                + benefit('Uformelt kontor midt i København')
              + '</div>'
              + '<div style="display:flex;align-items:center;justify-content:center;gap:7px;margin-bottom:18px;font-family:Inter,sans-serif;font-size:12.5px;color:#667085;">'
                + '<span style="display:inline-flex;gap:1px;">' + star + star + star + star + star + '</span>'
                + '<span><strong style="color:#1F2223;font-weight:700;">4,7</strong> på Trustpilot · 495 anmeldelser</span>'
              + '</div>'
              + '<button id="pm-exit-cta" style="width:100%;background:#F8E965;color:#1F2223;border:none;border-radius:12px;padding:15px;font-family:Onest,sans-serif;font-weight:600;font-size:16px;cursor:pointer;">Søg nu</button>'
              + '<div style="text-align:center;margin-top:12px;"><button id="pm-exit-later" style="border:none;background:transparent;font-family:Inter,sans-serif;font-size:13px;color:#98A2B3;cursor:pointer;">Måske senere</button></div>'
            + '</div>'
          + '</div>';
          document.body.appendChild(ov);
          requestAnimationFrame(function () { ov.style.opacity = '1'; var card = ov.firstChild; if (card) card.style.transform = 'scale(1)'; });
          const close = () => { try { ov.style.opacity = '0'; var card = ov.firstChild; if (card) card.style.transform = 'scale(0.96)'; setTimeout(function () { try { ov.remove(); } catch (_) {} }, 210); } catch (_) { try { ov.remove(); } catch (_) {} } };
          ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
          const cb = ov.querySelector('#pm-exit-close'); if (cb) cb.addEventListener('click', close);
          const later = ov.querySelector('#pm-exit-later'); if (later) later.addEventListener('click', close);
          const cta = ov.querySelector('#pm-exit-cta');
          if (cta) cta.addEventListener('click', () => {
            close();
            try {
              const t = document.getElementById('ansog-form') || document.getElementById('cta-bottom');
              if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } else { location.hash = '#ansog-form'; }
            } catch (_) { try { location.hash = '#ansog-form'; } catch (_) {} }
          });
          try { this.track('exit_intent_shown', {}); } catch (_) {}
        } catch (_) {}
      };
      // Desktop: cursor leaves the top edge (toward tabs / close).
      this._exitMouse = (e) => { if (!e.relatedTarget && e.clientY <= 0) showExit(); };
      document.addEventListener('mouseout', this._exitMouse);
      // Mobile (no mouse-leave on touch): detect a fast upward scroll back
      // toward the top after the visitor has engaged with the page — a much
      // cleaner "about to leave" signal than hijacking the Back button (which
      // misfired on every in-page "#" link).
      try {
        var lastY = window.scrollY || 0, lastT = Date.now(), engaged = false, maxY = 0;
        this._exitScroll = function () {
          try {
            var y = window.scrollY || 0, t = Date.now();
            if (y > maxY) maxY = y;
            if (maxY > 800) engaged = true;                 // scrolled well into the page
            var dt = (t - lastT) || 1;
            var v = (y - lastY) / dt;                        // px/ms; negative = scrolling up
            if (engaged && y < 320 && v < -1.1) showExit();  // fast swipe up near the top
            lastY = y; lastT = t;
          } catch (_) {}
        };
        window.addEventListener('scroll', this._exitScroll, { passive: true });
      } catch (_) {}
    } catch (_) {}

    // Payslip lightbox gallery: large overlay with prev/next via side click-zones, arrows, and ← → keys.
    try {
      const openGallery = (srcs, start) => {
        try {
          if (!srcs || !srcs.length) return;
          let i = ((start % srcs.length) + srcs.length) % srcs.length;
          const ov = document.createElement('div');
          ov.className = 'pm-lightbox';
          ov.style.cssText = 'position:fixed;inset:0;z-index:2100;background:rgba(16,24,40,0.85);overflow:hidden;';
          const arrowCss = 'position:fixed;top:50%;transform:translateY(-50%);z-index:3;width:48px;height:48px;border:none;border-radius:50%;background:rgba(255,255,255,0.16);color:#fff;font-size:24px;line-height:1;cursor:pointer;';
          const multi = srcs.length > 1;
          ov.innerHTML =
              '<img class="pm-lb-img" alt="Lønseddel" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);max-width:min(900px,94vw);max-height:90vh;width:auto;height:auto;border-radius:10px;box-shadow:0 30px 80px rgba(0,0,0,0.5);background:#fff;z-index:1;">'
            + (multi ? '<div class="pm-lb-prev" style="position:absolute;left:0;top:0;width:50%;height:100%;z-index:2;cursor:pointer;"></div>' : '')
            + (multi ? '<div class="pm-lb-next" style="position:absolute;right:0;top:0;width:50%;height:100%;z-index:2;cursor:pointer;"></div>' : '')
            + (multi ? '<button class="pm-lb-prev-btn" aria-label="Forrige" style="' + arrowCss + 'left:16px;">&lsaquo;</button>' : '')
            + (multi ? '<button class="pm-lb-next-btn" aria-label="Næste" style="' + arrowCss + 'right:16px;">&rsaquo;</button>' : '')
            + '<button class="pm-lb-close" aria-label="Luk" style="position:fixed;top:16px;right:18px;z-index:4;width:44px;height:44px;border:none;border-radius:50%;background:rgba(255,255,255,0.16);color:#fff;font-size:26px;line-height:1;cursor:pointer;">&times;</button>'
            + (multi ? '<div class="pm-lb-count" style="position:fixed;bottom:20px;left:0;right:0;text-align:center;z-index:3;color:rgba(255,255,255,0.8);font-family:Inter,sans-serif;font-size:13px;pointer-events:none;"></div>' : '');
          document.body.appendChild(ov);
          const imgEl = ov.querySelector('.pm-lb-img');
          const countEl = ov.querySelector('.pm-lb-count');
          const render = () => { imgEl.src = srcs[i]; if (countEl) countEl.textContent = (i + 1) + ' / ' + srcs.length; };
          const go = (d) => { i = ((i + d) % srcs.length + srcs.length) % srcs.length; render(); };
          const close = () => { try { ov.remove(); document.removeEventListener('keydown', onKey); } catch (_) {} };
          const onKey = (e) => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1); };
          const on = (sel, fn) => { const el = ov.querySelector(sel); if (el) el.addEventListener('click', function (e) { e.stopPropagation(); fn(); }); };
          on('.pm-lb-prev', () => go(-1));
          on('.pm-lb-next', () => go(1));
          on('.pm-lb-prev-btn', () => go(-1));
          on('.pm-lb-next-btn', () => go(1));
          on('.pm-lb-close', close);
          document.addEventListener('keydown', onKey);
          render();
        } catch (_) {}
      };
      this._payslipClick = (e) => {
        try {
          const a = e.target.closest ? e.target.closest('a.pm-payslip') : null;
          if (!a) return;
          e.preventDefault();
          const links = Array.prototype.slice.call(document.querySelectorAll('a.pm-payslip'));
          const srcs = links.map(function (l) { return l.getAttribute('href'); }).filter(Boolean);
          const idx = links.indexOf(a);
          openGallery(srcs, idx < 0 ? 0 : idx);
        } catch (_) {}
      };
      document.addEventListener('click', this._payslipClick);
    } catch (_) {}
  }
  componentWillUnmount() {
    window.removeEventListener('scroll', this._scroll);
    if (this._onFocusIn) document.removeEventListener('focusin', this._onFocusIn);
    if (this._pmInput) document.removeEventListener('input', this._pmInput);
    if (this._pmBlur) document.removeEventListener('focusout', this._pmBlur);
    if (this._pmChange) document.removeEventListener('change', this._pmChange);
    if (this._pmDrag) ['dragenter', 'dragover', 'dragleave', 'drop', 'dragend'].forEach((t) => document.removeEventListener(t, this._pmDrag));
    if (this._io) { try { this._io.disconnect(); } catch (_) {} }
    if (this._exitMouse) document.removeEventListener('mouseout', this._exitMouse);
    if (this._exitScroll) window.removeEventListener('scroll', this._exitScroll);
    if (this._payslipClick) document.removeEventListener('click', this._payslipClick);
  }

  componentDidUpdate(pp, ps) {
    const prevIdx = this._lastCarouselIndex;
    this._lastCarouselIndex = this.state.carouselIndex;
    if (prevIdx !== undefined && prevIdx !== this.state.carouselIndex) {
      const dir = this.state.carouselIndex > prevIdx ? 1 : -1;
      this.setState({ cx: (dir * 56) + 'px', co: 0, tr: 'none' });
      requestAnimationFrame(() => requestAnimationFrame(() => this.setState({ cx: '0px', co: 1, tr: 'transform 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.4s ease' })));
    }
  }

  playInline(e) {
    const t = e.currentTarget;
    const v = t.querySelector('video');
    if (!v) return;
    t.querySelectorAll('*').forEach(el => { if (el !== v && getComputedStyle(el).pointerEvents === 'none') el.style.display = 'none'; });
    v.muted = false; v.controls = true; v.setAttribute('controls', 'controls');
    const p = v.play(); if (p && p.catch) p.catch(() => {});
  }

  async onSubmit(e) {
    e.preventDefault();
    const form = e.target;
    // Validate required fields explicitly by name. The dc runtime drops the
    // required="" attribute (empty string is falsy in React), so both native
    // validation and a [required] selector are no-ops — we must check ourselves.
    // Validate every shown field with the shared per-field validator (same rules as the
    // live/blur validation), mark each inline, and focus the first invalid one. The dc
    // runtime drops required="", so this is the only enforcement.
    let firstBad = null;
    ['fullName', 'email', 'phone', 'age', 'salesExperience'].forEach((name) => {
      const el = form.querySelector('[name="' + name + '"]');
      if (el && !this.pmValidateEl(el) && !firstBad) firstBad = el;
    });
    // Exactly one of CV-file / LinkedIn is shown, depending on the "no CV" toggle.
    const fileEl = form.querySelector('input[type="file"]');
    const liInput = form.querySelector('[name="linkedin"]');
    if (fileEl) { if (!this.pmValidateEl(fileEl) && !firstBad) firstBad = fileEl; }
    else if (liInput) { if (!this.pmValidateEl(liInput) && !firstBad) firstBad = liInput; }
    if (firstBad) {
      this.track('application_error', { reason: firstBad.name === 'linkedin' ? 'linkedin_invalid' : 'validation' });
      this.setState({ formStatus: 'Ret venligst de markerede felter.', statusKind: 'error' });
      try { firstBad.focus(); } catch (_) {}
      return;
    }
    // Write back the normalised https LinkedIn URL so it's stored/sent correctly
    // (input is accepted without a scheme / www, e.g. "linkedin.com/in/x").
    if (liInput) { const li = this.normalizeLinkedIn(liInput.value); if (li.ok) liInput.value = li.url; }
    this.setState({ submitting: true, formStatus: '', statusKind: 'loading' }); // the button's spinner shows progress
    try {
      const fd = new FormData(form);
      const payload = {
        fullName: fd.get('fullName') || '',
        email: fd.get('email') || '',
        phone: fd.get('phone') || '',
        age: fd.get('age') || '',
        salesExperience: fd.get('salesExperience') || '',
        linkedin: fd.get('linkedin') || '',
        source: typeof location !== 'undefined' ? location.pathname : '',
        variant: this.variantId(),
        site: this.siteId()
      };
      const fileInput = form.querySelector('input[type="file"]');
      const f0 = fileInput && fileInput.files && fileInput.files[0];
      if (f0) {
        if (f0.size > 4 * 1024 * 1024) {
          this.track('application_error', { reason: 'file_too_large' });
          this.setState({ submitting: false, formStatus: 'Din CV-fil er for stor (maks 4 MB).', statusKind: 'error' });
          return;
        }
      }
      // Sent as multipart (raw file bytes, not base64) so a 4 MB CV stays under Vercel's
      // 4.5 MB request-body limit. Handled by app/api/apply/route.js.
      const body = new FormData();
      Object.keys(payload).forEach((k) => body.append(k, String(payload[k])));
      if (f0) body.append('resume', f0, f0.name);
      const resp = await fetch('/api/apply', { method: 'POST', body });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      if (typeof window !== 'undefined' && window.fbq) {
        var sk = this.siteId();
        // Standard event keeps working for existing setups; content_category
        // carries the site so Meta can split the 3 roles (custom conversions /
        // breakdown). Plus a distinct custom event per role for per-ad optimization.
        window.fbq('track', 'SubmitApplication', { content_category: sk });
        try { window.fbq('trackCustom', 'Apply_' + sk.replace(/-/g, '_'), { content_category: sk }); } catch (_) {}
      }
      this.track('application_submit', { cv: !!f0 });
      form.reset();
      this.pmClearForm(form);
      this.setState({ submitting: false, formStatus: 'Tak for din ansøgning! Vi vender tilbage hurtigst muligt.', statusKind: 'success', successOpen: true, successCv: !!f0, noCV: false });
    } catch (err) {
      this.track('application_error', { reason: 'server' });
      this.setState({ submitting: false, formStatus: 'Noget gik galt. Prøv igen, eller skriv til kontakt@powermatch.dk.', statusKind: 'error' });
    }
  }

  icon(path) {
    return { __html: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F2223" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>' };
  }

  renderVals() {
    const cfg = this.siteCfg();
    const base = this.props.baseSalary ?? cfg.base;
    const per = this.props.provisionPerSale ?? cfg.per;
    const tMin = cfg.tiers.min, tAvg = cfg.tiers.avg, tTop = cfg.tiers.top;
    const sales = this.state.sales;
    const commission = sales * per;
    const kind = this.state.statusKind;
    const statusColor = kind === 'success' ? '#17B26A' : kind === 'error' ? '#F04438' : '#667085';
    const tier = sales >= tTop ? 'top' : sales >= tAvg ? 'avg' : sales >= tMin ? 'min' : 'under';
    const tierLabel = tier === 'top' ? cfg.tierTop : tier === 'avg' ? 'Gennemsnit' : tier === 'min' ? 'Bare minimum' : 'Under minimum';
    const tierColor = tier === 'top' ? '#17B26A' : tier === 'avg' ? '#a8971a' : tier === 'min' ? '#667085' : '#F04438';
    const reelsList = this.reelData();
    const rn = reelsList.length;
    const ci = ((this.state.carouselIndex % rn) + rn) % rn;
    const layout = this.props.videoLayout ?? 'strip';
    const salaryLayout = this.props.salaryLayout ?? 'classic';
    const tierDefs = [
      { key: 'min', label: 'Bare minimum', n: tMin },
      { key: 'avg', label: 'Gennemsnit', n: tAvg },
      { key: 'top', label: cfg.tierTop, n: tTop }
    ];
    const topTotal = base + tTop * per;
    const barTiers = tierDefs.map(t => {
      const total = base + t.n * per;
      return {
        key: t.key, label: t.label, n: t.n,
        total: this.fmtDKK(total),
        heightPct: Math.round(total / topTotal * 100) + '%',
        active: sales === t.n,
        barBg: sales === t.n ? '#F8E965' : '#EAECF0',
        labelColor: sales === t.n ? '#1F2223' : '#667085',
        set: () => this.setState({ sales: t.n })
      };
    });
    // ---- A/B/C test: hero copy + section order/visibility per variant ----
    // A = current page (control). B = culture-led. C = credibility/proof-led.
    const V = this.variantId(); // app/page.js already applies the site's ab / fixed variant setting
    const HERO = {
      A: { a: 'Sælg et produkt folk ', b: 'faktisk vil have', c: '', sub: 'Bliv en del af PowerMatchs salgsteam i København og hjælp virksomheder i byggebranchen med at finde de rigtige folk — mens du tjener provision uden loft.' },
      B: { a: 'Bliv en del af et salgshold, ', b: 'der vinder', c: '', sub: 'Udgående B2B-telefonsalg fra vores kontor midt i København — du får leads, oplæring, tryg grundløn og provision uden loft.' },
      C: { a: 'Ring ud med et produkt, som ', b: 'kunderne elsker', c: '', sub: 'Udgående B2B-telefonsalg fra vores kontor i København. Du får leads og et produkt med 4,7 på Trustpilot i ryggen — plus tryg grundløn og provision uden loft.' }
    };
    const hc = cfg.remote ? { a: cfg.heroA, b: cfg.heroB, c: '', sub: cfg.heroSub } : (HERO[V] || HERO.A);
    const ORD = {
      A: { stats: 1, about: 2, product: 3, process: 4, salary: 5, videos: 6, team: 7, reviews: 8, loenseddel: 9, benefits: 10, location: 11, cta: 12 },
      B: { videos: 1, team: 2, benefits: 3, reviews: 4, stats: 5, salary: 6, about: 7, loenseddel: 8, cta: 9, location: 10, product: 90, process: 91 },
      C: { reviews: 1, stats: 2, videos: 3, salary: 4, product: 5, loenseddel: 6, about: 7, team: 8, benefits: 9, cta: 10, location: 11, process: 99 }
    };
    const HIDE = { A: {}, B: { product: true, process: true }, C: { process: true } };
    const ord = ORD[V] || ORD.A;
    const hid = Object.assign({}, HIDE[V] || {});
    if (!cfg.showPayslips) hid.loenseddel = true;
    if (cfg.remote) { hid.location = true; hid.benefits = true; }
    const disp = {};
    ['stats', 'about', 'product', 'process', 'salary', 'videos', 'team', 'reviews', 'loenseddel', 'benefits', 'location', 'cta'].forEach(function (k) { disp[k] = hid[k] ? 'none' : 'block'; });
    disp.remoteintro = cfg.remote ? 'block' : 'none';
    return {
      isA: V === 'A', isB: V === 'B', isC: V === 'C', vclass: 'pm-v-' + V,
      navProduct: disp.product === 'none' ? 'none' : 'list-item',
      navProcess: disp.process === 'none' ? 'none' : 'list-item',
      heroH1a: hc.a, heroH1b: hc.b, heroH1c: hc.c, heroSub: hc.sub,
      heroProofDisp: V === 'C' ? 'inline-flex' : 'none',
      heroProof: 'Fra 0 til 100 mio. kr. på 2 år',
      ord: ord, disp: disp,
      sales,
      baseFmt: this.fmtDKK(base),
      commission: this.fmtDKK(commission),
      total: this.fmtDKK(base + commission),
      tierLabel, tierColor,
      tierPill: { bg: tier === 'top' ? '#ECFDF3' : tier === 'avg' ? '#FEFCE9' : tier === 'min' ? '#F2F4F7' : '#FEF3F2' },
      salaryClassic: salaryLayout === 'classic',
      salarySplit: salaryLayout === 'split',
      salaryBars: salaryLayout === 'bars',
      barTiers,
      sliderPct: (sales / cfg.sliderMax * 100) + '%',
      salaryEyebrow: cfg.salaryEyebrow,
      salarySub: cfg.salarySub,
      salaryScaleMax: cfg.sliderMax + ' ' + cfg.unitScale,
      sliderMax: cfg.sliderMax,
      chipMin: 'Bare minimum · ' + tMin,
      chipAvg: 'Gennemsnit · ' + tAvg,
      chipTop: cfg.tierTop + ' · ' + tTop,
      commissionLabel: cfg.commissionLabel,
      commissionUnit: cfg.commissionUnit,
      remoteHeading: cfg.remoteHeading || '',
      cultureList: cfg.culture || [],
      taskList: (cfg.task || []).map(function (x) { return { text: x }; }),
      careerText: cfg.career || '',
      minC: { bg: tier === 'min' ? '#1F2223' : '#fff', fg: tier === 'min' ? '#fff' : '#1F2223', bd: tier === 'min' ? '#1F2223' : '#EAECF0' },
      avgC: { bg: tier === 'avg' ? '#1F2223' : '#fff', fg: tier === 'avg' ? '#fff' : '#1F2223', bd: tier === 'avg' ? '#1F2223' : '#EAECF0' },
      topC: { bg: tier === 'top' ? '#1F2223' : '#fff', fg: tier === 'top' ? '#fff' : '#1F2223', bd: tier === 'top' ? '#1F2223' : '#EAECF0' },
      setMin: () => this.setState({ sales: tMin }),
      setAvg: () => this.setState({ sales: tAvg }),
      setTop: () => this.setState({ sales: tTop }),
      onSlider: (e) => this.setState({ sales: parseInt(e.target.value, 10) }),
      submitting: this.state.submitting,
      successOpen: this.state.successOpen,
      successCv: this.state.successCv,
      closeSuccess: () => this.setState({ successOpen: false }),
      submitLabel: cfg.submitBtn, // while sending, the buttons show a spinner instead (.pm-btn-spinner)
      formStatus: this.state.formStatus,
      statusColor,
      onSubmit: (e) => this.onSubmit(e),
      noCV: this.state.noCV,
      showResume: !this.state.noCV,
      toggleNoCV: (e) => this.setState({ noCV: e.target.checked }),
      trustpilotUrl: this.props.trustpilotUrl ?? 'https://dk.trustpilot.com/review/powermatch.dk',
      fabOpacity: this.state.fab ? '1' : '0',
      fabTransform: this.state.fab ? 'translateY(0)' : 'translateY(20px)',
      fabEvents: this.state.fab ? 'auto' : 'none',
      bigStars: [1, 2, 3, 4, 5],
      playInline: (e) => this.playInline(e),
      cx: this.state.cx,
      co: this.state.co,
      tr: this.state.tr,
      teamQuote: { text: 'Den bedste beslutning jeg har taget. Fede kollegaer, et produkt jeg faktisk tror på, og min løn vokser hver måned.', name: 'Andreas Offenberg', role: 'Senior Account Manager', img: '/landing/assets/ba18088e.png' },
      reels: reelsList,
      videoStrip: true,
      videoCarousel: false,
      carouselActive: reelsList[ci],
      carouselPrev: reelsList[(ci - 1 + rn) % rn],
      carouselNext: reelsList[(ci + 1) % rn],
      carouselGoPrev: () => this.setState(s => ({ carouselIndex: s.carouselIndex - 1 })),
      carouselGoNext: () => this.setState(s => ({ carouselIndex: s.carouselIndex + 1 })),
      carouselPos: (ci + 1) + ' / ' + rn,
      stats: [
        { value: '100M+', label: 'Omsætning (DKK)' },
        { value: '2 år', label: 'Fra 0 til 100M' },
        { value: '1000+', label: 'Matches' },
        { value: '20+', label: 'Kollegaer' }
      ],
      ctaBullets: cfg.ctaBullets,
      compareRows: [
        { label: 'Earning potential', other: 'Capped bonus, low ceiling', pm: 'Uncapped commission, no limit' },
        { label: 'What you sell', other: 'A hard sell nobody wants', pm: 'A product people actually want' },
        { label: 'Growth', other: 'Slow, unclear path', pm: 'From 0 to 100M in 2 years' },
        { label: 'The team', other: 'Silos and closed doors', pm: 'Informal, direct access to everyone' },
        { label: 'Onboarding', other: 'Sink or swim', pm: 'Real training and support' }
      ],
      adminItems: ['Kontrakt genereret', 'Onboarding klaret', 'Timesedler kører', 'Løn & fakturering'],
      reviews: (PM_SHARED.reviews || []).map(function (r) { return { text: r.text, author: r.author }; }),
      benefits: [
        { tag: 'Kultur', title: 'Månedlig PowerDay', body: 'Hver måned holder vi PowerDay med mål, konkurrencer, fede præmier og masser af sjov.', iconSvg: this.icon('<path d="M6 9H4.5a2.5 2.5 0 010-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 000-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0012 0V2z"></path>') },
        { tag: 'Kultur', title: 'Månedlige events', body: 'Restauranter, klubber og andre aktiviteter. Vi holder holdet tæt — også uden for kontoret.', iconSvg: this.icon('<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"></path>') },
        { tag: 'Kultur', title: 'Fredagsbar', body: 'Slut ugen af med en kold øl eller sodavand sammen med kollegaerne. Uformelt, hyggeligt og velfortjent.', iconSvg: this.icon('<path d="M17 11h1a3 3 0 010 6h-1"></path><path d="M9 12v6"></path><path d="M13 12v6"></path><path d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 010-5c.78 0 1.57.5 2.5.5S9.44 3 11 3s2 .5 3 .5 1.72-.5 2.5-.5a2.5 2.5 0 010 5c-.78 0-1.5-.5-2.5-.5z"></path>') },
        { tag: 'Hold', title: 'Uformelt kontor', body: 'Direkte adgang til alle i virksomheden. Ingen lukkede døre, ingen siloer. Vi arbejder tæt sammen.', iconSvg: this.icon('<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 00-3-3.87"></path><path d="M16 3.13a4 4 0 010 7.75"></path>') },
        { tag: 'Vækst', title: 'Vækstraket', body: 'Fra 0 til 100 millioner kroner i omsætning på 2 år. Du kommer med på en raket der allerede flyver.', iconSvg: this.icon('<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91 0z"></path><path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>') },
        { tag: 'Løn', title: 'God løn + provision', body: 'Solid grundløn plus høj provision uden loft. Jo mere du sælger, jo mere tjener du. Ingen grænse.', iconSvg: this.icon('<line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"></path>') }
      ],
      faces: (PM_SHARED.faces || []).map((c, i) => ({
        img: c.img, name: c.name, role: c.role,
        cls: 'pm-face' + (this.state.openFace === i ? ' pm-open' : ''),
        tap: () => this.setState(s => ({ openFace: s.openFace === i ? -1 : i }))
      }))
    };
  }

  render() {
    return <Template v={this.renderVals()} />;
  }
}
