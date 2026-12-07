import type { Metadata } from 'next';
import Link from 'next/link';
import { surveySections } from './questions';
import { SurveyForm } from './components/SurveyForm';

export const metadata: Metadata = {
  title: 'How do you run your hotel? — Lodgen research',
  description: 'A short survey for Nigerian hotel managers and owners about how the front desk really works.',
  robots: { index: false, follow: false },
};

export default function DiscoverySurveyPage() {
  return (
    <main className="dsp-root">
      <style>{`
        .dsp-root {
          min-height: 100svh;
          background: var(--color-bg, #faf7f1);
          color: var(--color-text-primary, #1a1a1a);
          font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .dsp-header {
          width: 100%;
          border-bottom: 1px solid var(--color-border, #e8e3d8);
          background: var(--color-surface, #fff);
        }
        .dsp-header-inner {
          max-width: 720px;
          margin: 0 auto;
          padding: 18px 20px;
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 16px;
        }
        .dsp-logo {
          font-family: var(--font-serif, Georgia, serif);
          font-weight: 500;
          font-size: 1.25rem;
          color: var(--color-text-primary, #1a1a1a);
          text-decoration: none;
          letter-spacing: -0.01em;
        }
        .dsp-logo em {
          font-style: italic;
          color: var(--color-brand, #c9a96e);
        }
        .dsp-tag {
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          font-weight: 600;
          color: var(--color-text-secondary, #6f6a5f);
        }
        .dsp-hero {
          max-width: 720px;
          width: 100%;
          padding: 56px 20px 8px;
          text-align: center;
        }
        .dsp-hero h1 {
          font-family: var(--font-serif, Georgia, serif);
          font-weight: 400;
          font-size: clamp(2rem, 5vw, 2.9rem);
          line-height: 1.12;
          letter-spacing: -0.02em;
          margin: 0 0 14px;
        }
        .dsp-hero h1 em {
          font-style: italic;
        }
        .dsp-hero p {
          font-size: 1rem;
          line-height: 1.65;
          color: var(--color-text-secondary, #6f6a5f);
          max-width: 46ch;
          margin: 0 auto;
        }
        .dsp-hero .dsp-usp {
          margin-top: 18px;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--color-brand, #a8863c);
          letter-spacing: 0.02em;
        }
        .dsp-formwrap {
          width: 100%;
          max-width: 720px;
          padding: 32px 20px 80px;
        }

        /* ── Form chrome ───────────────────────────── */
        .dsf-progress {
          height: 3px;
          border-radius: 999px;
          background: var(--color-border, #e8e3d8);
          overflow: hidden;
          margin-bottom: 10px;
        }
        .dsf-progress-bar {
          height: 100%;
          background: linear-gradient(to right, var(--color-brand, #c9a96e), #dfc9a2);
          transition: width 0.3s ease;
        }
        .dsf-progress-label {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-text-secondary, #6f6a5f);
          margin: 0 0 24px;
        }
        .dsf-section {
          border: none;
          margin: 0;
          padding: 0;
        }
        .dsf-section legend {
          padding: 0;
          margin-bottom: 20px;
        }
        .dsf-section legend h2 {
          font-family: var(--font-serif, Georgia, serif);
          font-weight: 400;
          font-size: 1.5rem;
          letter-spacing: -0.01em;
          margin: 0;
        }
        .dsf-question {
          margin-bottom: 26px;
        }
        .dsf-question-label {
          display: block;
          font-size: 0.95rem;
          font-weight: 600;
          margin-bottom: 8px;
          line-height: 1.4;
        }
        .dsf-required { color: #c0392b; }
        .dsf-options {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 14px;
        }
        .dsf-option {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid var(--color-border-strong, #d8d3c8);
          background: var(--color-surface, #fff);
          font-size: 0.88rem;
          transition: border-color 0.15s ease, background 0.15s ease;
        }
        .dsf-option:has(input:checked) {
          border-color: var(--color-brand, #c9a96e);
          background: rgba(201, 169, 110, 0.08);
        }
        .dsf-split {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 12px;
        }
        .dsf-split-item label {
          display: block;
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--color-text-secondary, #6f6a5f);
          margin-bottom: 6px;
        }
        .dsf-split-item input {
          width: 100%;
          border-radius: 10px;
          border: 1px solid var(--color-border-strong, #d8d3c8);
          background: var(--color-surface, #fff);
          padding: 10px 12px;
          font-size: 0.925rem;
        }
        .dsf-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: 34px;
        }
        .dsf-btn-primary,
        .dsf-btn-secondary {
          border-radius: 12px;
          padding: 13px 26px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.15s ease, transform 0.15s ease;
          border: none;
        }
        .dsf-btn-primary {
          background: var(--color-brand, #c9a96e);
          color: #1a1509;
        }
        .dsf-btn-secondary {
          background: transparent;
          border: 1px solid var(--color-border-strong, #d8d3c8);
          color: var(--color-text-secondary, #6f6a5f);
        }
        .dsf-btn-primary:disabled,
        .dsf-btn-secondary:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .dsf-btn-primary:not(:disabled):hover,
        .dsf-btn-secondary:not(:disabled):hover {
          opacity: 0.88;
          transform: translateY(-1px);
        }
        .dsf-error {
          color: #c0392b;
          font-size: 0.88rem;
          margin-top: 12px;
        }

        /* ── Thank-you state ───────────────────────── */
        .dsf-done {
          max-width: 520px;
          margin: 80px auto 120px;
          text-align: center;
          padding: 0 20px;
        }
        .dsf-done-icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 22px;
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.6rem;
          color: #1a1509;
          background: var(--color-brand, #c9a96e);
        }
        .dsf-done h2 {
          font-family: var(--font-serif, Georgia, serif);
          font-weight: 400;
          font-size: 1.8rem;
          margin: 0 0 12px;
        }
        .dsf-done p {
          color: var(--color-text-secondary, #6f6a5f);
          line-height: 1.65;
          font-size: 0.95rem;
        }
      `}</style>

      <header className="dsp-header">
        <div className="dsp-header-inner">
          <Link href="/" className="dsp-logo">
            L<em>o</em>dgen
          </Link>
          <span className="dsp-tag">Hotel Research</span>
        </div>
      </header>

      <section className="dsp-hero">
        <h1>
          How do you <em>really</em> run your front&nbsp;desk?
        </h1>
        <p>
          We are building tools for independent hotels in Nigeria, and we would rather
          hear from you than guess. This takes about 6 minutes. There are no wrong
          answers — especially the messy ones.
        </p>
        <p className="dsp-usp">6 minutes · 7 short sections · no account needed</p>
      </section>

      <div className="dsp-formwrap">
        <SurveyForm sections={surveySections} />
      </div>
    </main>
  );
}
