import type { Metadata } from 'next';
import Link from 'next/link';
import { surveySections } from './questions';
import { SurveyForm } from './components/SurveyForm';

export const metadata: Metadata = {
  title: 'How do you run your hotel? — Lodgen hotelier research',
  description:
    'A 6-minute survey for Nigerian hotel managers and owners. Your answers decide what gets built — and stay private.',
  robots: { index: false, follow: false },
};

export default function DiscoverySurveyPage() {
  return (
    <main className="dsp">
      <style>{`
        :root {
          --sv-ink: #1d1913;
          --sv-ink-soft: #5d574c;
          --sv-ink-faint: #8a8375;
          --sv-gold: #a8863c;
          --sv-gold-strong: #8f6f2c;
          --sv-paper: #faf8f3;
          --sv-card: #ffffff;
          --sv-line: #e7e1d4;
          --sv-line-strong: #d4ccba;
          --sv-tint: #f3eee2;
          --sv-danger: #b3402a;
        }

        .dsp {
          min-height: 100svh;
          background: var(--sv-paper);
          color: var(--sv-ink);
          font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
          -webkit-font-smoothing: antialiased;
        }
        .dsp * { box-sizing: border-box; }

        /* ── Header ─────────────────────────────────────── */
        .dsp-header {
          position: sticky; top: 0; z-index: 20;
          background: rgba(250, 248, 243, 0.92);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--sv-line);
        }
        .dsp-header-inner {
          max-width: 640px; margin: 0 auto;
          padding: 14px 20px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .dsp-logo {
          font-family: var(--font-serif, Georgia, serif);
          font-weight: 500; font-size: 1.15rem;
          color: var(--sv-ink); text-decoration: none; letter-spacing: -0.01em;
        }
        .dsp-logo em { font-style: italic; color: var(--sv-gold); }
        .dsp-header-tag {
          font-size: 0.68rem; text-transform: uppercase;
          letter-spacing: 0.14em; font-weight: 700; color: var(--sv-ink-faint);
        }

        /* ── Hero ───────────────────────────────────────── */
        .dsp-hero { max-width: 640px; margin: 0 auto; padding: 48px 20px 0; }
        .dsp-hero h1 {
          font-family: var(--font-serif, Georgia, serif);
          font-weight: 400;
          font-size: clamp(1.9rem, 6.5vw, 2.75rem);
          line-height: 1.12; letter-spacing: -0.02em;
          margin: 0 0 16px;
        }
        .dsp-hero h1 em { font-style: italic; color: var(--sv-gold-strong); }
        .dsp-hero-lead {
          font-size: 1.02rem; line-height: 1.7; color: var(--sv-ink-soft);
          margin: 0 0 8px;
        }
        .dsp-hero-meta {
          display: flex; flex-wrap: wrap; gap: 6px 18px;
          margin: 20px 0 0; padding: 0; list-style: none;
        }
        .dsp-hero-meta li {
          font-size: 0.8rem; font-weight: 600; color: var(--sv-ink-faint);
          display: flex; align-items: center; gap: 7px;
        }
        .dsp-hero-meta svg { flex: none; }

        /* ── Purpose / promise cards ────────────────────── */
        .dsp-promise {
          max-width: 640px; margin: 28px auto 0; padding: 0 20px;
          display: grid; gap: 10px;
        }
        .dsp-promise-item {
          background: var(--sv-card);
          border: 1px solid var(--sv-line);
          border-radius: 14px;
          padding: 14px 16px;
          display: flex; gap: 12px; align-items: flex-start;
        }
        .dsp-promise-icon {
          flex: none; width: 34px; height: 34px; border-radius: 10px;
          background: var(--sv-tint); color: var(--sv-gold-strong);
          display: flex; align-items: center; justify-content: center;
        }
        .dsp-promise-item h3 {
          margin: 0 0 3px; font-size: 0.86rem; font-weight: 700; color: var(--sv-ink);
        }
        .dsp-promise-item p {
          margin: 0; font-size: 0.84rem; line-height: 1.55; color: var(--sv-ink-soft);
        }

        /* ── Form column ────────────────────────────────── */
        .dsp-formwrap {
          max-width: 640px; margin: 0 auto;
          padding: 36px 20px 140px;
        }

        /* Section head */
        .dsv-section-head { margin-bottom: 22px; }
        .dsv-step-count {
          margin: 0 0 10px; font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase; color: var(--sv-gold);
        }
        .dsv-step-count span { color: var(--sv-line-strong); margin: 0 2px; }
        .dsv-section-head h2 {
          font-family: var(--font-serif, Georgia, serif);
          font-weight: 400; font-size: clamp(1.45rem, 5vw, 1.9rem);
          line-height: 1.15; letter-spacing: -0.015em; margin: 0 0 10px;
        }
        .dsv-purpose {
          font-size: 0.92rem; line-height: 1.65; color: var(--sv-ink-soft); margin: 0;
          padding-left: 12px; border-left: 2px solid var(--sv-gold);
        }

        /* Progress dots */
        .dsv-dots { display: flex; gap: 6px; margin: 18px 0 6px; }
        .dsv-dot { flex: 1; height: 3px; border-radius: 99px; background: var(--sv-line); }
        .dsv-dot-done { background: var(--sv-gold); }
        .dsv-dot-now { background: var(--sv-gold); box-shadow: 0 0 0 3px rgba(168,134,60,0.18); }

        /* Questions */
        .dsv-section { border: none; margin: 18px 0 0; padding: 0; }
        .dsv-question { margin-bottom: 28px; }
        .dsv-q-label {
          display: block; font-size: 0.98rem; font-weight: 650;
          line-height: 1.45; margin-bottom: 4px; cursor: default;
        }
        .dsv-q-num { color: var(--sv-gold); margin-right: 6px; font-variant-numeric: tabular-nums; }
        .dsv-q-required { color: var(--sv-ink-faint); font-weight: 500; font-size: 0.8em; }
        .dsv-q-why {
          font-size: 0.8rem; line-height: 1.5; color: var(--sv-ink-faint);
          margin: 0 0 10px;
        }

        /* Inputs — 16px font prevents iOS zoom-on-focus */
        .dsv-input {
          width: 100%;
          border-radius: 12px;
          border: 1px solid var(--sv-line-strong);
          background: var(--sv-card);
          padding: 14px 15px;
          font-size: 1rem;
          font-family: inherit;
          color: var(--sv-ink);
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
          min-height: 48px;
        }
        .dsv-input:focus-visible {
          border-color: var(--sv-gold);
          box-shadow: 0 0 0 3px rgba(168, 134, 60, 0.16);
        }
        .dsv-input::placeholder { color: #b5ae9e; }
        .dsv-textarea { min-height: 110px; resize: vertical; }

        /* Option chips — full-width, 48px tap rows on mobile */
        .dsv-option-list { display: grid; gap: 8px; }
        .dsv-option {
          position: relative;
          border: 1px solid var(--sv-line-strong);
          border-radius: 12px;
          background: var(--sv-card);
          overflow: hidden;
          transition: border-color 0.15s ease, background 0.15s ease;
        }
        .dsv-option:hover { border-color: var(--sv-gold); }
        .dsv-option:has(input:checked) {
          border-color: var(--sv-gold);
          background: var(--sv-tint);
        }
        .dsv-option input {
          position: absolute; opacity: 0; width: 100%; height: 100%;
          left: 0; top: 0; margin: 0; cursor: pointer;
        }
        .dsv-option label {
          position: relative; z-index: 1;
          display: flex; align-items: center; gap: 12px;
          padding: 14px 15px; font-size: 0.95rem;
          min-height: 48px; cursor: pointer; user-select: none;
        }
        .dsv-option label::before {
          content: '';
          flex: none; width: 20px; height: 20px;
          border: 1.5px solid var(--sv-line-strong);
          border-radius: 999px;
          background: var(--sv-card);
          transition: border-color 0.15s ease;
        }
        .dsv-option:has(input[type='checkbox']) label::before { border-radius: 6px; }
        .dsv-option:has(input:checked) label::before {
          border-color: var(--sv-gold);
          background: var(--sv-gold);
          box-shadow: inset 0 0 0 3.5px var(--sv-card);
        }
        .dsv-option:focus-within { box-shadow: 0 0 0 3px rgba(168, 134, 60, 0.16); }

        /* Channel split */
        .dsv-split { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
        .dsv-split-item label {
          display: block; font-size: 0.75rem; font-weight: 700;
          color: var(--sv-ink-faint); margin-bottom: 5px; letter-spacing: 0.02em;
        }
        .dsv-split-item input {
          width: 100%; border-radius: 12px;
          border: 1px solid var(--sv-line-strong);
          background: var(--sv-card);
          padding: 12px 14px; font-size: 1rem; min-height: 48px;
          font-family: inherit; outline: none;
        }
        .dsv-split-item input:focus-visible {
          border-color: var(--sv-gold);
          box-shadow: 0 0 0 3px rgba(168, 134, 60, 0.16);
        }

        /* Sticky actions */
        .dsv-actions {
          position: fixed; left: 0; right: 0; bottom: 0; z-index: 30;
          background: rgba(250, 248, 243, 0.96);
          backdrop-filter: blur(10px);
          border-top: 1px solid var(--sv-line);
          padding-bottom: env(safe-area-inset-bottom);
        }
        .dsv-actions-inner { max-width: 640px; margin: 0 auto; padding: 12px 20px 14px; }
        .dsv-progress { height: 3px; border-radius: 99px; background: var(--sv-line); margin-bottom: 12px; }
        .dsv-progress-fill { height: 100%; border-radius: 99px; background: var(--sv-gold); transition: width 0.35s ease; }
        .dsv-actions-row { display: flex; gap: 10px; }
        .dsv-btn {
          border: none; border-radius: 13px;
          font-size: 0.95rem; font-weight: 700; font-family: inherit;
          padding: 15px 22px; min-height: 50px; flex: 1;
          cursor: pointer; transition: opacity 0.15s ease, transform 0.15s ease;
        }
        .dsv-btn-go { background: var(--sv-ink); color: #f6f2e8; }
        .dsv-btn-go:not(:disabled):active { transform: translateY(1px); }
        .dsv-btn-back { flex: 0 0 auto; background: transparent; color: var(--sv-ink-soft); padding: 15px 18px; }
        .dsv-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .dsv-missing {
          margin: 10px 0 0; font-size: 0.78rem; line-height: 1.5;
          color: var(--sv-ink-faint); text-align: center;
        }
        .dsv-missing-ok { color: var(--sv-gold-strong); font-weight: 600; }
        .dsv-error {
          margin: 12px 0 0; font-size: 0.85rem; color: var(--sv-danger);
          background: rgba(179, 64, 42, 0.07);
          border: 1px solid rgba(179, 64, 42, 0.25);
          border-radius: 10px; padding: 10px 12px;
        }

        /* Thank you */
        .dsv-done {
          max-width: 640px; margin: 0 auto; padding: 56px 24px 120px;
          text-align: center;
        }
        .dsv-done-mark {
          width: 64px; height: 64px; margin: 0 auto 22px;
          border-radius: 999px; display: flex; align-items: center; justify-content: center;
          background: var(--sv-gold); color: #1a1509;
        }
        .dsv-done h2 {
          font-family: var(--font-serif, Georgia, serif);
          font-weight: 400; font-size: 1.9rem; margin: 0 0 12px; letter-spacing: -0.01em;
        }
        .dsv-done > p { color: var(--sv-ink-soft); line-height: 1.7; font-size: 0.98rem; }
        .dsv-done-list {
          list-style: none; margin: 24px auto 0; padding: 0;
          max-width: 420px; text-align: left; display: grid; gap: 10px;
        }
        .dsv-done-list li {
          font-size: 0.88rem; color: var(--sv-ink-soft); line-height: 1.55;
          padding-left: 26px; position: relative;
        }
        .dsv-done-list li::before {
          content: '✓'; position: absolute; left: 0; top: 0;
          color: var(--sv-gold-strong); font-weight: 700;
        }
        .dsv-done-link {
          display: inline-block; margin-top: 30px;
          color: var(--sv-gold-strong); font-weight: 600; font-size: 0.9rem;
          text-decoration: none; border-bottom: 1px solid var(--sv-gold);
        }

        /* Footer privacy note */
        .dsp-foot {
          max-width: 640px; margin: 0 auto; padding: 0 20px 48px;
        }
        .dsp-foot-note {
          font-size: 0.76rem; line-height: 1.6; color: var(--sv-ink-faint);
          padding-top: 16px; border-top: 1px solid var(--sv-line);
          margin: 0;
        }

        @media (min-width: 640px) {
          .dsv-option-list { grid-template-columns: 1fr 1fr; }
          .dsv-split { grid-template-columns: repeat(4, 1fr); }
          .dsp-promise { grid-template-columns: 1fr 1fr 1fr; }
          .dsv-btn { flex: 0 0 auto; min-width: 180px; }
          .dsv-actions-row { justify-content: space-between; }
        }
        @media (prefers-reduced-motion: reduce) {
          .dsv-progress-fill, .dsv-btn, .dsv-option { transition: none; }
        }
      `}</style>

      <header className="dsp-header">
        <div className="dsp-header-inner">
          <Link href="/" className="dsp-logo">
            L<em>o</em>dgen
          </Link>
          <span className="dsp-header-tag">Hotel research</span>
        </div>
      </header>

      <section className="dsp-hero">
        <h1>
          You run a hotel. <em>We want to know what actually breaks.</em>
        </h1>
        <p className="dsp-hero-lead">
          We are building tools for independent hotels in Nigeria — and before we write
          another line of code, we are asking the people who live the job every day.
          Your answers decide what gets built first.
        </p>
        <ul className="dsp-hero-meta">
          <li>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
            About 6 minutes
          </li>
          <li>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7 4v5c0 4.4-3 8.4-7 9-4-.6-7-4.6-7-9V7z"/></svg>
            No account needed
          </li>
          <li>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
            Answers stay private
          </li>
        </ul>
      </section>

      <section className="dsp-promise" aria-label="How your answers are used">
        <div className="dsp-promise-item">
          <span className="dsp-promise-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 15h6"/></svg>
          </span>
          <div>
            <h3>What this is for</h3>
            <p>Research, full stop. We use your answers to decide which problems to solve first. Nothing else.</p>
          </div>
        </div>
        <div className="dsp-promise-item">
          <span className="dsp-promise-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
          </span>
          <div>
            <h3>How your answers are kept safe</h3>
            <p>Stored securely, seen only by our product team, never sold or shared. Contact details are optional — leave them blank and you stay anonymous.</p>
          </div>
        </div>
        <div className="dsp-promise-item">
          <span className="dsp-promise-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>
          </span>
          <div>
            <h3>What you get out of it</h3>
            <p>A front-desk tool shaped by hoteliers, not by software engineers guessing. And early access once it exists, if you want it.</p>
          </div>
        </div>
      </section>

      <div className="dsp-formwrap">
        <SurveyForm sections={surveySections} />
      </div>

      <div className="dsp-foot">
        <p className="dsp-foot-note">
          Your responses are stored securely and used only for this research. We never
          share, sell, or publish them, and we will never add you to a marketing list —
          if you leave a contact, it is only so we can ask a follow-up question. Want your
          response deleted? Email us and it is gone, no questions asked.
        </p>
      </div>
    </main>
  );
}
