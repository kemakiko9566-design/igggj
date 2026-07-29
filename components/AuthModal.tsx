'use client';

import { useState } from 'react';
import { useAuth } from './AuthProvider';

type Mode = 'login' | 'register';

export default function AuthModal() {
  const { authOpen, closeAuth, signIn, signUp, configured } = useAuth();
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!authOpen) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setBusy(true);
    const res =
      mode === 'login'
        ? await signIn(email, password)
        : await signUp(email, password);
    setBusy(false);
    if (res.error) {
      setError(res.error);
      return;
    }
    if (res.needsConfirmation) {
      setInfo('注册成功。请查收验证邮件后登录。');
      setMode('login');
      return;
    }
    setEmail('');
    setPassword('');
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={closeAuth}
    >
      <div
        className="w-full max-w-md border border-blood bg-[#0A0A0A] p-6 font-mono shadow-[0_0_40px_rgba(177,18,38,0.25)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b border-border-blood pb-3">
          <h2 className="font-display text-xl tracking-wide text-bone">
            {mode === 'login' ? 'ACCESS TERMINAL' : 'BECOME A CREATURE'}
          </h2>
          <button
            onClick={closeAuth}
            className="text-bone-dim transition-colors hover:text-blood"
            aria-label="close"
          >
            [ X ]
          </button>
        </div>

        {!configured && (
          <p className="mb-4 border border-border-blood bg-blood-faint/40 p-3 text-xs leading-relaxed text-bone-dim">
            SUPABASE 未配置。请复制 <span className="text-bone">.env.example</span> 为{' '}
            <span className="text-bone">.env.local</span> 并填入项目 URL 与 anon key
            后重启服务，即可启用真实注册 / 登录。
          </p>
        )}

        <div className="mb-4 flex gap-2 text-xs">
          <button
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`flex-1 border px-2 py-2 transition-colors ${
              mode === 'login'
                ? 'border-blood text-bone'
                : 'border-border text-bone-dim hover:text-bone'
            }`}
          >
            LOGIN
          </button>
          <button
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`flex-1 border px-2 py-2 transition-colors ${
              mode === 'register'
                ? 'border-blood text-bone'
                : 'border-border text-bone-dim hover:text-bone'
            }`}
          >
            REGISTER
          </button>
        </div>

        <form onSubmit={submit} className="space-y-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="EMAIL // 邮箱"
            className="w-full border border-border bg-black px-3 py-2 text-sm text-bone outline-none placeholder:text-bone-dim focus:border-blood"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="PASSWORD // 密钥 (≥6)"
            className="w-full border border-border bg-black px-3 py-2 text-sm text-bone outline-none placeholder:text-bone-dim focus:border-blood"
          />
          {error && <p className="text-xs text-blood">! {error}</p>}
          {info && <p className="text-xs text-toxic">{info}</p>}
          <button
            type="submit"
            disabled={busy || !configured}
            className="w-full border border-blood bg-blood px-3 py-2 text-sm font-semibold tracking-widest text-bone transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busy ? '...' : mode === 'login' ? 'ENTER' : 'REGISTER'}
          </button>
        </form>
      </div>
    </div>
  );
}
