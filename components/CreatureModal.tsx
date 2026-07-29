'use client';

import { useEffect, useState } from 'react';
import { useAuth } from './AuthProvider';
import { getSupabaseBrowser } from '@/lib/supabase/client';

interface Creature {
  id: string;
  name: string;
  species?: string | null;
  origin?: string | null;
  class?: string | null;
  threat_level?: string | null;
  status?: string | null;
  blood_accepted?: number;
  created_at?: string;
}

const CLASSES = ['ARTIST', 'AI CREATOR', 'MUSICIAN', 'GAME DEV', 'DESIGNER', 'OTHER'];
const THREAT = ['LOW', 'MEDIUM', 'HIGH', 'UNCLASSIFIED'];

export default function CreatureModal() {
  const { creatureOpen, closeCreature, user, configured } = useAuth();
  const [list, setList] = useState<Creature[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    species: '',
    origin: '',
    class: CLASSES[0],
    threat_level: THREAT[0],
    bio: '',
  });

  const load = async () => {
    if (!user) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    const { data } = await supabase
      .from('creatures')
      .select('*')
      .order('created_at', { ascending: false });
    setList((data as Creature[]) ?? []);
  };

  useEffect(() => {
    if (creatureOpen) {
      setError(null);
      load();
    }
  }, [creatureOpen, user]);

  if (!creatureOpen) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!user) {
      setError('请先登录');
      return;
    }
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setError('Supabase 未配置');
      return;
    }
    setLoading(true);
    const { error: insErr } = await supabase.from('creatures').insert({
      owner_id: user.id,
      name: form.name.trim(),
      species: form.species.trim() || null,
      origin: form.origin.trim() || null,
      class: form.class,
      threat_level: form.threat_level,
      status: 'ACTIVE',
      bio: form.bio.trim() || null,
    });
    setLoading(false);
    if (insErr) {
      setError(insErr.message);
      return;
    }
    setForm({ name: '', species: '', origin: '', class: CLASSES[0], threat_level: THREAT[0], bio: '' });
    load();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={closeCreature}
    >
      <div
        className="max-h-[88vh] w-full max-w-lg overflow-y-auto border border-blood bg-[#0A0A0A] p-6 font-mono shadow-[0_0_40px_rgba(177,18,38,0.25)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b border-border-blood pb-3">
          <h2 className="font-display text-xl tracking-wide text-bone">RELEASE CREATURE</h2>
          <button onClick={closeCreature} className="text-bone-dim hover:text-blood" aria-label="close">
            [ X ]
          </button>
        </div>

        {!configured && (
          <p className="mb-4 border border-border-blood bg-blood-faint/40 p-3 text-xs text-bone-dim">
            SUPABASE 未配置：Creature Profile 仅在你填入 <span className="text-bone">.env.local</span> 后写入数据库。
          </p>
        )}

        <form onSubmit={submit} className="space-y-3">
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="CREATURE NAME // 代号"
            className="w-full border border-border bg-black px-3 py-2 text-sm text-bone outline-none placeholder:text-bone-dim focus:border-blood"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              value={form.species}
              onChange={(e) => setForm({ ...form, species: e.target.value })}
              placeholder="SPECIES // 物种"
              className="border border-border bg-black px-3 py-2 text-sm text-bone outline-none placeholder:text-bone-dim focus:border-blood"
            />
            <input
              value={form.origin}
              onChange={(e) => setForm({ ...form, origin: e.target.value })}
              placeholder="ORIGIN // 出身"
              className="border border-border bg-black px-3 py-2 text-sm text-bone outline-none placeholder:text-bone-dim focus:border-blood"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <select
              value={form.class}
              onChange={(e) => setForm({ ...form, class: e.target.value })}
              className="border border-border bg-black px-3 py-2 text-sm text-bone outline-none focus:border-blood"
            >
              {CLASSES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={form.threat_level}
              onChange={(e) => setForm({ ...form, threat_level: e.target.value })}
              className="border border-border bg-black px-3 py-2 text-sm text-bone outline-none focus:border-blood"
            >
              {THREAT.map((t) => (
                <option key={t} value={t}>
                  THREAT: {t}
                </option>
              ))}
            </select>
          </div>
          <textarea
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            placeholder="BIO // 简介"
            rows={3}
            className="w-full resize-none border border-border bg-black px-3 py-2 text-sm text-bone outline-none placeholder:text-bone-dim focus:border-blood"
          />
          {error && <p className="text-xs text-blood">! {error}</p>}
          <button
            type="submit"
            disabled={loading || !configured}
            className="w-full border border-blood bg-blood px-3 py-2 text-sm font-semibold tracking-widest text-bone hover:opacity-90 disabled:opacity-40"
          >
            {loading ? 'RELEASING...' : 'RELEASE'}
          </button>
        </form>

        {list.length > 0 && (
          <div className="mt-6 border-t border-border pt-4">
            <p className="mb-2 text-xs tracking-widest text-bone-dim">YOUR CREATURES</p>
            <ul className="space-y-2">
              {list.map((c) => (
                <li
                  key={c.id}
                  className="flex items-center justify-between border border-border bg-black/40 px-3 py-2 text-sm text-bone"
                >
                  <span>{c.name}</span>
                  <span className="text-xs text-bone-dim">
                    {c.class} · {c.threat_level}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
