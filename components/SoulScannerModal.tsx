'use client';

import { useEffect, useMemo, useState } from 'react';
import { QUESTIONS } from '@/lib/soul-data';
import type { SoulCard, SoulInterpretation } from '@/lib/soul-engine';
import { getSupabaseBrowser } from '@/lib/supabase/client';
import { useAuth } from './AuthProvider';

type Phase = 'intro' | 'questions' | 'analyzing' | 'result';

interface SaveStatus {
  ok: boolean;
  demo?: boolean;
  msg: string;
}

const TOTAL = QUESTIONS.length;

export default function SoulScannerModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { user, configured, openAuth } = useAuth();
  const [phase, setPhase] = useState<Phase>('intro');
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    new Array(TOTAL).fill(null)
  );
  const [result, setResult] = useState<SoulCard | null>(null);
  const [vector, setVector] = useState<number[]>([]);
  const [interpretation, setInterpretation] = useState<SoulInterpretation | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  const progress = useMemo(
    () => Math.round(((current + (phase === 'questions' ? 1 : 0)) / TOTAL) * 100),
    [current, phase]
  );

  // Reset every time the modal opens.
  useEffect(() => {
    if (open) {
      setPhase('intro');
      setCurrent(0);
      setAnswers(new Array(TOTAL).fill(null));
      setResult(null);
      setVector([]);
      setInterpretation(null);
      setSaveStatus(null);
      setError(null);
    }
  }, [open]);

  // Escape to close.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const selectOption = (optIndex: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = optIndex;
      return next;
    });
    // brief feedback delay, then advance
    window.setTimeout(() => {
      setCurrent((c) => {
        if (c + 1 >= TOTAL) {
          setPhase('analyzing');
          return c;
        }
        return c + 1;
      });
    }, 220);
  };

  const goBack = () => {
    setCurrent((c) => (c > 0 ? c - 1 : 0));
  };

  const persist = async (
    card: SoulCard,
    vec: number[],
    interp: SoulInterpretation
  ) => {
    // Demo fallback: always keep a local copy.
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(
          'ld_soul_scan',
          JSON.stringify({ card, vector: vec, interpretation: interp, savedAt: new Date().toISOString() })
        );
      } catch {
        /* ignore */
      }
    }

    if (configured && user) {
      const supabase = getSupabaseBrowser();
      if (supabase) {
        const { error: dbErr } = await supabase.from('soul_scans').insert({
          user_id: user.id,
          answers,
          trait_vector: `[${vec.join(',')}]`,
          result: { card, interpretation: interp },
        });
        if (dbErr) {
          setSaveStatus({ ok: false, msg: `ARCHIVE FAILED: ${dbErr.message}` });
        } else {
          setSaveStatus({ ok: true, msg: 'SCAN ARCHIVED ✔' });
        }
        return;
      }
    }

    if (configured && !user) {
      setSaveStatus({ ok: true, demo: true, msg: 'DEMO — LOGIN TO PERSIST PERMANENTLY' });
    } else {
      setSaveStatus({ ok: true, demo: true, msg: 'DEMO MODE — CONFIGURE SUPABASE TO PERSIST' });
    }
  };

  // Analyzing → call API → result.
  useEffect(() => {
    if (phase !== 'analyzing') return;
    let cancelled = false;
    const t = window.setTimeout(async () => {
      try {
        const res = await fetch('/api/soul-scan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ answers }),
        });
        if (!res.ok) throw new Error(`scan failed: ${res.status}`);
        const data = await res.json();
        if (cancelled) return;
        setResult(data.card);
        setVector(data.vector ?? data.card?.traitVector ?? []);
        setInterpretation(data.interpretation);
        setPhase('result');
        await persist(data.card, data.vector ?? data.card?.traitVector ?? [], data.interpretation);
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : 'SCAN FAILED');
        setPhase('result');
      }
    }, 1800);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  if (!open) return null;

  const q = QUESTIONS[current];
  const allAnswered = answers.every((a) => a !== null);

  return (
    <div className="soul-overlay active" role="dialog" aria-modal="true">
      <div className="soul-overlay-scanline" />
      <div className="soul-overlay-noise" />
      <button className="soul-overlay-close" onClick={onClose} aria-label="Close">
        <span>✕</span>
        <span className="soul-close-label">CLOSE</span>
      </button>

      {/* ---------- INTRO ---------- */}
      {phase === 'intro' && (
        <div className="soul-phase active">
          <div className="soul-intro" style={{ textAlign: 'center', marginBottom: 28 }}>
            <p className="glitch-text" data-text="SOUL_SCANNER.exe" style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--c-blood)', margin: 0 }}>
              SOUL_SCANNER.exe
            </p>
            <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--c-bone-dim)', fontSize: '0.7rem', marginTop: 8 }}>
              &gt; DEPTH: {TOTAL} QUESTIONS / 10 MODULES / EST. RUNTIME: 15 MIN
            </p>
            <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--c-bone-dim)', fontSize: '0.7rem' }}>
              &gt; OUTPUT: ARCHETYPE + 24-DIM PERSONALITY VECTOR (pgvector)
            </p>
          </div>
          <button
            className="soul-begin-btn"
            onClick={() => setPhase('questions')}
          >
            <span className="soul-begin-en">RUN SOUL_SCANNER.exe</span>
            <span className="soul-begin-cn">运行扫描程序</span>
            <span className="soul-begin-arrow">→</span>
          </button>
        </div>
      )}

      {/* ---------- QUESTIONS ---------- */}
      {phase === 'questions' && q && (
        <div className="soul-phase active">
          <div className="soul-q-header">
            <div className="soul-q-progress-bar">
              <div className="soul-q-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="soul-q-meta">
              <span className="soul-q-chapter">
                {q.chName} / {q.chCn}
              </span>
              <span className="soul-q-counter">
                {current + 1} / {TOTAL}
              </span>
            </div>
          </div>
          <div className="soul-q-card">
            <div className="soul-q-number">Q{current + 1}</div>
            <div className="soul-q-text">{q.q}</div>
            <div className="soul-q-text-cn">{q.qCn}</div>
            <div className="soul-q-options">
              {q.opts.map((opt, i) => (
                <button
                  key={i}
                  className={`soul-option ${answers[current] === i ? 'selected' : ''}`}
                  onClick={() => selectOption(i)}
                >
                  <span className="soul-opt-en">{opt.t}</span>
                  <span className="soul-opt-cn">{opt.tCn}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="soul-q-nav">
            <button className="soul-q-back" onClick={goBack} disabled={current === 0}>
              ← BACK
            </button>
          </div>
          <div className="soul-q-dots">
            {QUESTIONS.map((_, i) => (
              <span
                key={i}
                className={`soul-q-dot ${i === current ? 'active' : ''} ${
                  answers[i] !== null ? 'completed' : ''
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* ---------- ANALYZING ---------- */}
      {phase === 'analyzing' && (
        <div className="soul-phase active">
          <div className="soul-analyzing-content">
            <div className="soul-analyzing-eye">
              <svg className="soul-eye-svg" viewBox="0 0 200 120" aria-hidden="true">
                <ellipse cx="100" cy="60" rx="90" ry="44" fill="none" stroke="#B11226" strokeWidth="2" />
                <circle cx="100" cy="60" r="42" fill="none" stroke="#B11226" strokeWidth="1" opacity="0.4" />
                <circle id="soul-eye-pupil" cx="100" cy="60" r="17" fill="#B11226" />
              </svg>
            </div>
            <div className="soul-analyzing-text">ANALYZING SOUL...</div>
            <div className="soul-analyzing-sub">DECRYPTING PERSONALITY MATRIX</div>
            <div className="soul-analyzing-bars">
              {[0, 1, 2].map((i) => (
                <div className="soul-bar-line" key={i}>
                  <span className="soul-bar-fill" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ---------- RESULT ---------- */}
      {phase === 'result' && (
        <div className="soul-phase active">
          {error && (
            <div className="soul-card-result">
              <div className="soul-archetype-name" style={{ color: 'var(--c-blood)' }}>
                SCAN ERROR
              </div>
              <div className="soul-archetype-desc">{error}</div>
              <div className="soul-result-actions">
                <button className="soul-result-btn" onClick={() => setPhase('intro')}>
                  <span>RETRY</span>
                  <span className="soul-result-btn-cn">重试</span>
                </button>
                <button className="soul-result-btn" onClick={onClose}>
                  <span>CLOSE</span>
                  <span className="soul-result-btn-cn">关闭</span>
                </button>
              </div>
            </div>
          )}

          {!error && result && (
            <>
              <div className="soul-card-result">
                <div className="soul-archetype-label">ARCHETYPE</div>
                <div className="soul-archetype-name">{result.archetype.name}</div>
                <div className="soul-archetype-cn">{result.archetype.nameCn}</div>
                <div className="soul-archetype-desc">
                  {result.archetype.desc}
                  <br />
                  {result.archetype.descCn}
                </div>

                <div className="soul-trait-section">
                  <div className="soul-trait-label">CORE TRAITS / 核心特质</div>
                  {result.coreTraits.map((t) => (
                    <TraitBar key={t.key} label={t.label} cn={t.cn} val={t.val} />
                  ))}
                </div>

                <div className="soul-trait-section">
                  <div className="soul-trait-label">SECONDARY TRAITS / 次级特质</div>
                  {result.secondaryTraits.map((t) => (
                    <TraitBar key={t.key} label={t.label} cn={t.cn} val={t.val} />
                  ))}
                </div>

                <div className="soul-trait-section">
                  <div className="soul-trait-label">PROFILE / 人格画像</div>
                  <div className="soul-profile-line">
                    <span>AESTHETIC</span>
                    <strong>
                      {result.aesthetics.map((a) => result.aestheticLabels[a.trait]).join(' + ')}
                    </strong>
                  </div>
                  <div className="soul-profile-line">
                    <span>DYNAMIC</span>
                    <strong>
                      {result.dynamicInfo.en} / {result.dynamicInfo.cn}
                    </strong>
                  </div>
                  <div className="soul-profile-line">
                    <span>VALUE</span>
                    <strong>
                      {result.valueInfo.en} / {result.valueInfo.cn}
                    </strong>
                  </div>
                  <div className="soul-profile-line">
                    <span>SHADOW</span>
                    <strong>{result.shadow.trait.toUpperCase()}</strong>
                  </div>
                  <div className="soul-profile-line">
                    <span>COMPATIBILITY</span>
                    <strong>{result.compatibility}%</strong>
                  </div>
                </div>

                {interpretation && (
                  <div className="soul-trait-section">
                    <div className="soul-trait-label">
                      ORACLE READING / 神谕解读 {interpretation.source === 'ai' ? '(AI)' : '(TEMPLATE)'}
                    </div>
                    <p className="soul-reading-en">{interpretation.en}</p>
                    <p className="soul-reading-cn">{interpretation.cn}</p>
                  </div>
                )}
              </div>

              <div className="soul-result-actions">
                <button className="soul-result-btn" onClick={() => setPhase('intro')}>
                  <span>RUN AGAIN</span>
                  <span className="soul-result-btn-cn">重新扫描</span>
                </button>
                <button className="soul-result-btn" onClick={onClose}>
                  <span>CLOSE</span>
                  <span className="soul-result-btn-cn">关闭</span>
                </button>
              </div>

              {saveStatus && (
                <div className={`soul-save-status ${saveStatus.ok ? 'ok' : 'err'} ${saveStatus.demo ? 'demo' : ''}`}>
                  {saveStatus.demo && configured && !user ? (
                    <button className="soul-save-login" onClick={openAuth}>
                      {saveStatus.msg} → LOGIN
                    </button>
                  ) : (
                    <span>{saveStatus.msg}</span>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function TraitBar({ label, cn, val }: { label: string; cn: string; val: number }) {
  return (
    <div className="soul-trait-row">
      <div className="soul-trait-name">
        {label} <span className="soul-trait-cn">{cn}</span>
        <span className="soul-trait-val">{val}%</span>
      </div>
      <div className="soul-trait-bar">
        <div className="soul-trait-bar-fill" style={{ width: `${val}%` }} />
      </div>
    </div>
  );
}
