'use client';
import { useEffect, useRef } from 'react';

// Pop-up shown after an application (and CV) was sent successfully: animated check mark.
// Opened by LandingPage (v.successOpen); closes via button, Escape or a click on the backdrop.
// Styles: `.pm-success*` in app/globals.css.
export default function SuccessModal({ v }) {
  const btn = useRef(null);

  useEffect(() => {
    if (!v.successOpen) return undefined;
    btn.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') v.closeSuccess(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [v.successOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!v.successOpen) return null;
  return (
    <div className="pm-success-backdrop" onClick={v.closeSuccess}>
      <div className="pm-success-card" role="dialog" aria-modal="true" aria-labelledby="pm-success-title"
        onClick={(e) => e.stopPropagation()}>
        <svg className="pm-success-check" viewBox="0 0 52 52" aria-hidden="true">
          <circle className="pm-success-circle" cx="26" cy="26" r="24" fill="none" />
          <path className="pm-success-tick" fill="none" d="M14.5 27.5l7.5 7.5 15.5-16" />
        </svg>
        <h2 id="pm-success-title">Tak for din ansøgning!</h2>
        <p>
          {v.successCv ? 'Vi har modtaget din ansøgning og dit CV.' : 'Vi har modtaget din ansøgning.'}
          {' '}Vi vender tilbage hurtigst muligt.
        </p>
        <button ref={btn} type="button" className="pm-success-btn" onClick={v.closeSuccess}>Luk</button>
      </div>
    </div>
  );
}
