'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Question, Section } from '../questions';

type AnswerValue = string | string[] | Record<string, string>;

interface QuestionFieldProps {
  question: Question;
  value: AnswerValue | undefined;
  onChange: (value: AnswerValue) => void;
}

function QuestionField({ question, value, onChange }: QuestionFieldProps) {
  const str = typeof value === 'string' ? value : '';
  const arr = Array.isArray(value) ? value : [];

  switch (question.type) {
    case 'radio':
      return (
        <div className="dsv-option-list" role="radiogroup" aria-label={question.label}>
          {question.options?.map((opt) => {
            const id = `${question.id}-${opt.replace(/\W+/g, '-')}`;
            return (
              <div key={opt} className="dsv-option">
                <input
                  type="radio"
                  id={id}
                  name={question.id}
                  value={opt}
                  checked={str === opt}
                  onChange={() => onChange(opt)}
                />
                <label htmlFor={id}>{opt}</label>
              </div>
            );
          })}
        </div>
      );

    case 'checkbox':
      return (
        <div className="dsv-option-list">
          {question.options?.map((opt) => {
            const id = `${question.id}-${opt.replace(/\W+/g, '-')}`;
            return (
              <div key={opt} className="dsv-option">
                <input
                  type="checkbox"
                  id={id}
                  checked={arr.includes(opt)}
                  onChange={(e) => {
                    const next = e.target.checked ? [...arr, opt] : arr.filter((o) => o !== opt);
                    onChange(next);
                  }}
                />
                <label htmlFor={id}>{opt}</label>
              </div>
            );
          })}
        </div>
      );

    case 'split': {
      const current = (typeof value === 'object' && value !== null && !Array.isArray(value)) ? value : {};
      return (
        <div className="dsv-split">
          {question.splitFields?.map((f) => {
            const id = `${question.id}-${f.id}`;
            return (
              <div key={f.id} className="dsv-split-item">
                <label htmlFor={id}>{f.label}</label>
                <input
                  id={id}
                  type="number"
                  min={0}
                  max={100}
                  inputMode="numeric"
                  placeholder="0"
                  value={current[f.id] ?? ''}
                  onChange={(e) => onChange({ ...current, [f.id]: e.target.value })}
                />
              </div>
            );
          })}
        </div>
      );
    }

    case 'number':
      return (
        <input
          id={`f-${question.id}`}
          className="dsv-input"
          type="number"
          inputMode="numeric"
          placeholder={question.placeholder}
          value={str}
          onChange={(e) => onChange(e.target.value)}
        />
      );

    case 'text':
      return (
        <textarea
          id={`f-${question.id}`}
          className="dsv-input dsv-textarea"
          placeholder={question.placeholder ?? 'A sentence or two is plenty'}
          value={str}
          rows={4}
          onChange={(e) => onChange(e.target.value)}
        />
      );

    default:
      return (
        <input
          id={`f-${question.id}`}
          className="dsv-input"
          type="text"
          placeholder={question.placeholder}
          value={str}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }
}

function isAnswered(v: AnswerValue | undefined): boolean {
  if (typeof v === 'string') return v.trim().length > 0;
  if (Array.isArray(v)) return v.length > 0;
  if (typeof v === 'object' && v !== null) return Object.values(v).some((x) => String(x).trim() !== '');
  return false;
}

export function SurveyForm({ sections }: { sections: Section[] }) {
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const totalSteps = sections.length;
  const section = sections[step];
  const isLast = step === totalSteps - 1;

  const setAnswer = (questionId: string, value: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const missingRequired = useMemo(
    () => section.questions.filter((q) => q.required && !isAnswered(answers[q.id])).map((q) => q.label),
    [answers, section],
  );

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step]);

  async function submit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/discovery-responses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(answers),
      });
      if (!res.ok) throw new Error(`Submission failed (${res.status})`);
      setDone(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      setError(
        e instanceof Error && e.message.includes('403')
          ? 'Your response was blocked. Please wait a moment and try again.'
          : 'Something went wrong sending your answers. Please try again — nothing was lost.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="dsv-done">
        <div className="dsv-done-mark" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h2>Thank you. Really.</h2>
        <p>
          Your answers just went straight to the people building this — not to a call centre,
          not to a marketing list. Hoteliers like you will decide what gets built first.
        </p>
        <ul className="dsv-done-list">
          <li>Your responses are stored securely and used only for this research.</li>
          <li>If you left a contact, we may reach out to hear more of the story.</li>
          <li>If you did not, this stays completely anonymous.</li>
        </ul>
        <a href="/" className="dsv-done-link">Back to Lodgen</a>
      </div>
    );
  }

  return (
    <div className="dsv-root">
      <div ref={topRef} aria-hidden="true" />

      {/* Section header */}
      <div className="dsv-section-head">
        <p className="dsv-step-count" aria-live="polite">
          Section {step + 1} <span aria-hidden="true">/</span> {totalSteps}
        </p>
        <h2>{section.title}</h2>
        <p className="dsv-purpose">{section.purpose}</p>
      </div>

      <div className="dsv-dots" role="tablist" aria-label="Survey progress">
        {sections.map((s, i) => (
          <span
            key={s.id}
            className={`dsv-dot ${i < step ? 'dsv-dot-done' : ''} ${i === step ? 'dsv-dot-now' : ''}`}
            aria-current={i === step ? 'step' : undefined}
          />
        ))}
      </div>

      <fieldset className="dsv-section">
        {section.questions.map((q, qi) => (
          <div key={q.id} className="dsv-question">
            {q.type === 'radio' || q.type === 'checkbox' ? (
              <span className="dsv-q-label" id={`g-${q.id}`}>
                <span className="dsv-q-num" aria-hidden="true">{qi + 1}.</span>
                {q.label}
                {q.required ? (
                  <span className="dsv-q-required" title="Required"> (needed)</span>
                ) : null}
              </span>
            ) : (
              <label className="dsv-q-label" htmlFor={`f-${q.id}`}>
                <span className="dsv-q-num" aria-hidden="true">{qi + 1}.</span>
                {q.label}
                {q.required ? (
                  <span className="dsv-q-required" title="Required"> (needed)</span>
                ) : null}
              </label>
            )}
            {q.why ? <p className="dsv-q-why">{q.why}</p> : null}
            <QuestionField question={q} value={answers[q.id]} onChange={(v) => setAnswer(q.id, v)} />
          </div>
        ))}
      </fieldset>

      {error ? <p className="dsv-error" role="alert">{error}</p> : null}

      {/* Sticky action bar — thumb reachable on mobile */}
      <div className="dsv-actions">
        <div className="dsv-actions-inner">
          <div className="dsv-progress" aria-hidden="true">
            <div className="dsv-progress-fill" style={{ width: `${((step + 1) / totalSteps) * 100}%` }} />
          </div>
          <div className="dsv-actions-row">
            <button
              type="button"
              className="dsv-btn dsv-btn-back"
              onClick={() => setStep((s) => s - 1)}
              disabled={step === 0}
            >
              Back
            </button>
            {isLast ? (
              <button
                type="button"
                className="dsv-btn dsv-btn-go"
                disabled={submitting || missingRequired.length > 0}
                onClick={submit}
              >
                {submitting ? 'Sending…' : 'Send my answers'}
              </button>
            ) : (
              <button
                type="button"
                className="dsv-btn dsv-btn-go"
                disabled={missingRequired.length > 0}
                onClick={() => setStep((s) => s + 1)}
              >
                Continue
              </button>
            )}
          </div>
          {missingRequired.length > 0 ? (
            <p className="dsv-missing" role="status">
              To continue, please answer: {missingRequired[0]}
              {missingRequired.length > 1 ? ` (and ${missingRequired.length - 1} more)` : ''}
            </p>
          ) : isLast ? (
            <p className="dsv-missing dsv-missing-ok">You are done — send whenever you are ready.</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
