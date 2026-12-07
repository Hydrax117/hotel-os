'use client';

import { useMemo, useState } from 'react';
import type { Question, Section } from '../questions';

type AnswerValue = string | string[] | Record<string, string>;

interface QuestionFieldProps {
  question: Question;
  value: AnswerValue | undefined;
  onChange: (value: AnswerValue) => void;
}

function QuestionField({ question, value, onChange }: QuestionFieldProps) {
  const inputStyle = {
    width: '100%',
    borderRadius: 10,
    border: '1px solid var(--color-border-strong, #d8d3c8)',
    background: 'var(--color-surface, #fff)',
    padding: '10px 12px',
    fontSize: '0.925rem',
    color: 'var(--color-text-primary, #1a1a1a)',
    outline: 'none',
  } as const;

  const str = typeof value === 'string' ? value : '';
  const arr = Array.isArray(value) ? value : [];

  switch (question.type) {
    case 'radio':
      return (
        <div className="dsf-options">
          {question.options?.map((opt) => (
            <label key={opt} className="dsf-option">
              <input
                type="radio"
                name={question.id}
                value={opt}
                checked={str === opt}
                onChange={() => onChange(opt)}
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      );

    case 'checkbox':
      return (
        <div className="dsf-options">
          {question.options?.map((opt) => (
            <label key={opt} className="dsf-option">
              <input
                type="checkbox"
                checked={arr.includes(opt)}
                onChange={(e) => {
                  const next = e.target.checked ? [...arr, opt] : arr.filter((o) => o !== opt);
                  onChange(next);
                }}
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      );

    case 'split': {
      const current = (typeof value === 'object' && value !== null && !Array.isArray(value)) ? value : {};
      return (
        <div className="dsf-split">
          {question.splitFields?.map((f) => (
            <div key={f.id} className="dsf-split-item">
              <label>{f.label}</label>
              <input
                type="number"
                min={0}
                max={100}
                inputMode="numeric"
                placeholder="0"
                value={current[f.id] ?? ''}
                onChange={(e) => onChange({ ...current, [f.id]: e.target.value })}
              />
            </div>
          ))}
        </div>
      );
    }

    case 'number':
      return (
        <input
          type="number"
          style={inputStyle}
          placeholder={question.placeholder}
          value={str}
          onChange={(e) => onChange(e.target.value)}
        />
      );

    case 'text':
      return (
        <textarea
          style={{ ...inputStyle, minHeight: 96, resize: 'vertical', fontFamily: 'inherit' }}
          placeholder={question.placeholder ?? 'Tell us in your own words — a sentence or two is plenty'}
          value={str}
          onChange={(e) => onChange(e.target.value)}
        />
      );

    default:
      return (
        <input
          type="text"
          style={inputStyle}
          placeholder={question.placeholder}
          value={str}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }
}

export function SurveyForm({ sections }: { sections: Section[] }) {
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const totalSteps = sections.length;

  const setAnswer = (questionId: string, value: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const sectionValid = useMemo(() => {
    const section = sections[step];
    if (!section) return true;
    return section.questions
      .filter((q) => q.required)
      .every((q) => {
        const v = answers[q.id];
        if (typeof v === 'string') return v.trim().length > 0;
        if (Array.isArray(v)) return v.length > 0;
        if (typeof v === 'object' && v !== null) return Object.values(v).some((x) => String(x).trim() !== '');
        return false;
      });
  }, [answers, sections, step]);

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
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
    setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="dsf-done">
        <div className="dsf-done-icon" aria-hidden="true">✓</div>
        <h2>Thank you — this genuinely helps.</h2>
        <p>
          Your answers go straight to the people building the product, not to a call centre.
          If you left your contact, we may reach out to hear more of the story.
        </p>
      </div>
    );
  }

  const section = sections[step];

  return (
    <div className="dsf-form">
      <div className="dsf-progress" aria-hidden="true">
        <div className="dsf-progress-bar" style={{ width: `${((step + 1) / totalSteps) * 100}%` }} />
      </div>
      <p className="dsf-progress-label">
        Section {step + 1} of {totalSteps} — {section.title}
      </p>

      <fieldset className="dsf-section">
        <legend>
          <h2>{section.title}</h2>
        </legend>

        {section.questions.map((q) => (
          <div key={q.id} className="dsf-question">
            <label className="dsf-question-label" htmlFor={`q-${q.id}`}>
              {q.label}
              {q.required ? <span className="dsf-required" title="Required"> *</span> : null}
            </label>
            <div id={`q-${q.id}`}>
              <QuestionField question={q} value={answers[q.id]} onChange={(v) => setAnswer(q.id, v)} />
            </div>
          </div>
        ))}
      </fieldset>

      {error ? <p className="dsf-error" role="alert">{error}</p> : null}

      <div className="dsf-nav">
        {step > 0 ? (
          <button type="button" className="dsf-btn-secondary" onClick={() => setStep((s) => s - 1)}>
            ← Back
          </button>
        ) : <span />}

        {step < totalSteps - 1 ? (
          <button
            type="button"
            className="dsf-btn-primary"
            disabled={!sectionValid}
            onClick={() => setStep((s) => s + 1)}
          >
            Continue →
          </button>
        ) : (
          <button
            type="button"
            className="dsf-btn-primary"
            disabled={submitting || !sectionValid}
            onClick={submit}
          >
            {submitting ? 'Submitting…' : 'Submit survey'}
          </button>
        )}
      </div>
    </div>
  );
}
