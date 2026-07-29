// Soul Scanner engine — pure, framework-agnostic.
// Ported 1:1 from js/soul-scanner.js (scoring + archetype matching).
// No data is hardcoded here: QUESTIONS / ARCHETYPES are supplied via
// createSoulEngine() so the same code runs in the browser and in the API route.

export interface SoulOption {
  t: string;
  tCn: string;
  s: Record<string, number>;
}

export interface SoulQuestion {
  ch: number;
  chName: string;
  chCn: string;
  q: string;
  qCn: string;
  opts: SoulOption[];
}

export type TraitLevel = 'high' | 'mid' | 'low';

export interface ArchetypeCondition {
  [trait: string]: TraitLevel;
}

export interface Archetype {
  id: string;
  name: string;
  nameCn: string;
  desc: string;
  descCn: string;
  match: string;
  matchCn: string;
  conditions: ArchetypeCondition;
}

// Canonical trait order — also the dimension order of the pgvector embedding.
export const ALL_TRAITS = [
  'creation', 'exploration', 'loyalty', 'independence', 'romanticism',
  'darkness', 'social', 'rebellion', 'industrial', 'gothic', 'cyber', 'natural',
  'leader', 'explorer', 'protector', 'muse', 'wealth', 'freedom', 'influence', 'legacy',
  'ambition', 'vulnerability', 'anger', 'desire',
] as const;

export type Trait = (typeof ALL_TRAITS)[number];

export interface TraitScore {
  key: string;
  label: string;
  cn: string;
  val: number; // 0-100 normalized
}

export interface SoulCard {
  creatureId: string;
  archetype: Archetype;
  coreTraits: TraitScore[];
  secondaryTraits: TraitScore[];
  aesthetics: { trait: string; value: number }[];
  aestheticLabels: Record<string, string>;
  dynamic: { trait: string; value: number };
  dynamicInfo: { en: string; cn: string };
  value: { trait: string; value: number };
  valueInfo: { en: string; cn: string };
  shadow: { trait: string; value: number };
  shadowInfo: { en: string; cn: string };
  compatibility: number;
  scanDate: string;
  rawScores: Record<string, number>;
  traitVector: number[]; // 24-dim, normalized 0-100
}

export interface SoulInterpretation {
  en: string;
  cn: string;
  source: 'ai' | 'template';
}

/**
 * Extract the `const QUESTIONS = [...]` and `const ARCHETYPES = [...]` literals
 * from the legacy js/soul-scanner.js source text. The arrays are pure data, so
 * we parse them with `new Function` (our own static file — not user input).
 */
export function extractSoulArrays(src: string): {
  QUESTIONS: SoulQuestion[];
  ARCHETYPES: Archetype[];
} {
  function extractArrayLiteral(name: string): string {
    const marker = `const ${name} = [`;
    const start = src.indexOf(marker);
    if (start < 0) throw new Error(`marker not found: ${name}`);
    const openIdx = start + marker.length - 1; // points at '['
    let depth = 0;
    let inStr = false;
    let strCh = '';
    let escaped = false;
    for (let i = openIdx; i < src.length; i++) {
      const c = src[i];
      if (inStr) {
        if (escaped) escaped = false;
        else if (c === '\\') escaped = true;
        else if (c === strCh) inStr = false;
        continue;
      }
      if (c === '"' || c === "'" || c === '`') {
        inStr = true;
        strCh = c;
        continue;
      }
      if (c === '[') depth++;
      else if (c === ']') {
        depth--;
        if (depth === 0) return src.slice(openIdx, i + 1);
      }
    }
    throw new Error(`unbalanced array: ${name}`);
  }

  const QUESTIONS = new Function('return ' + extractArrayLiteral('QUESTIONS'))() as SoulQuestion[];
  const ARCHETYPES = new Function('return ' + extractArrayLiteral('ARCHETYPES'))() as Archetype[];
  return { QUESTIONS, ARCHETYPES };
}

export function createSoulEngine(QUESTIONS: SoulQuestion[], ARCHETYPES: Archetype[]) {
  function getMaxPossible(trait: string): number {
    let max = 0;
    QUESTIONS.forEach((q) => {
      q.opts.forEach((opt) => {
        if (opt.s && opt.s[trait] && opt.s[trait] > 0) max += opt.s[trait];
      });
    });
    return max;
  }

  function normalizeTrait(value: number, max: number): number {
    if (max <= 0) return 0;
    const pct = Math.round((value / max) * 100);
    return Math.max(0, Math.min(100, pct));
  }

  function calculateScores(answers: (number | null)[]): Record<string, number> {
    const scores: Record<string, number> = {};
    ALL_TRAITS.forEach((t) => (scores[t] = 0));
    answers.forEach((answer, idx) => {
      const q = QUESTIONS[idx];
      if (!q || answer === null || answer === undefined) return;
      const opt = q.opts[answer];
      if (!opt || !opt.s) return;
      Object.keys(opt.s).forEach((trait) => {
        scores[trait] = (scores[trait] || 0) + opt.s[trait];
      });
    });
    return scores;
  }

  function determineArchetype(scores: Record<string, number>): Archetype {
    const normalized: Record<string, number> = {};
    ALL_TRAITS.forEach((t) => {
      const max = getMaxPossible(t);
      normalized[t] = max > 0 ? (scores[t] / max) * 100 : 0;
    });

    let bestMatch: Archetype | null = null;
    let bestScore = -1;
    ARCHETYPES.forEach((arch) => {
      let score = 0;
      const c = arch.conditions;
      Object.keys(c).forEach((trait) => {
        const level = c[trait];
        const val = normalized[trait] || 0;
        if (level === 'high' && val > 60) score += val;
        else if (level === 'mid' && val > 35) score += val * 0.5;
        else if (level === 'low' && val < 30) score += 20;
      });
      if (score > bestScore) {
        bestScore = score;
        bestMatch = arch;
      }
    });
    return bestMatch || ARCHETYPES[0];
  }

  function getTopTraits(
    scores: Record<string, number>,
    traits: string[],
    n: number
  ): { trait: string; value: number }[] {
    const arr = traits.map((t) => ({
      trait: t,
      value: normalizeTrait(scores[t] || 0, getMaxPossible(t)),
    }));
    arr.sort((a, b) => b.value - a.value);
    return arr.slice(0, n);
  }

  function generateCreatureId(): string {
    let id = 'LD-';
    for (let i = 0; i < 6; i++) id += Math.floor(Math.random() * 10);
    return id;
  }

  function buildVector(scores: Record<string, number>): number[] {
    return ALL_TRAITS.map((t) => normalizeTrait(scores[t] || 0, getMaxPossible(t)));
  }

  function buildSoulCard(answers: (number | null)[]): SoulCard {
    const scores = calculateScores(answers);
    const archetype = determineArchetype(scores);

    const coreTraits: TraitScore[] = [
      { key: 'creation', label: 'CREATION DRIVE', cn: '创造欲', val: normalizeTrait(scores.creation, getMaxPossible('creation')) },
      { key: 'exploration', label: 'EXPLORATION', cn: '探索欲', val: normalizeTrait(scores.exploration, getMaxPossible('exploration')) },
      { key: 'loyalty', label: 'LOYALTY', cn: '忠诚度', val: normalizeTrait(scores.loyalty, getMaxPossible('loyalty')) },
      { key: 'independence', label: 'INDEPENDENCE', cn: '独立性', val: normalizeTrait(scores.independence, getMaxPossible('independence')) },
    ];

    const secondaryTraits: TraitScore[] = [
      { key: 'romanticism', label: 'ROMANTICISM', cn: '浪漫主义', val: normalizeTrait(scores.romanticism, getMaxPossible('romanticism')) },
      { key: 'darkness', label: 'DARKNESS', cn: '黑暗倾向', val: normalizeTrait(scores.darkness, getMaxPossible('darkness')) },
      { key: 'rebellion', label: 'REBELLION', cn: '反叛度', val: normalizeTrait(scores.rebellion, getMaxPossible('rebellion')) },
      { key: 'social', label: 'SOCIAL NEED', cn: '社交需求', val: normalizeTrait(scores.social, getMaxPossible('social')) },
    ];

    const aesthetics = getTopTraits(scores, ['industrial', 'gothic', 'cyber', 'natural'], 2);
    const dynamic = getTopTraits(scores, ['leader', 'explorer', 'protector', 'muse'], 1)[0];
    const value = getTopTraits(scores, ['wealth', 'freedom', 'influence', 'legacy'], 1)[0];
    const shadow = getTopTraits(scores, ['ambition', 'vulnerability', 'anger', 'desire'], 1)[0];

    const shadowMap: Record<string, { en: string; cn: string }> = {
      ambition: { en: 'Hidden ambition drives you more than you admit. You want the throne, not just a seat at the table.', cn: '隐藏的野心比你承认的更驱动你。你想要王座，不只是桌旁的一个座位。' },
      vulnerability: { en: 'Beneath your armor lives a heart that fears being unlovable. You protect it with silence.', cn: '在你的盔甲下，跳动着一颗害怕不值得被爱的心。你用沉默保护它。' },
      anger: { en: 'A fire burns behind your calm. You could burn bridges you have not yet built.', cn: '在你平静的背后燃烧着火焰。你能烧毁尚未建造的桥梁。' },
      desire: { en: 'Your hunger has no bottom. You want to consume and be consumed. Enough is a word for others.', cn: '你的渴望没有底。你想要吞噬也被吞噬。满足是属于他人的词汇。' },
    };

    const dynamicMap: Record<string, { en: string; cn: string }> = {
      leader: { en: 'THE DIRECTOR', cn: '导演型' },
      explorer: { en: 'THE SEEKER', cn: '探索者型' },
      protector: { en: 'THE GUARDIAN', cn: '守护者型' },
      muse: { en: 'THE CATALYST', cn: '催化剂型' },
    };

    const valueMap: Record<string, { en: string; cn: string }> = {
      wealth: { en: 'SECURITY', cn: '安全感' },
      freedom: { en: 'FREEDOM', cn: '自由' },
      influence: { en: 'INFLUENCE', cn: '影响力' },
      legacy: { en: 'LEGACY', cn: '遗产' },
    };

    const aestheticLabels: Record<string, string> = {
      industrial: 'INDUSTRIAL',
      gothic: 'GOTHIC',
      cyber: 'CYBER',
      natural: 'NATURAL',
    };

    return {
      creatureId: generateCreatureId(),
      archetype,
      coreTraits,
      secondaryTraits,
      aesthetics,
      aestheticLabels,
      dynamic,
      dynamicInfo: dynamicMap[dynamic.trait] || dynamicMap.muse,
      value,
      valueInfo: valueMap[value.trait] || valueMap.legacy,
      shadow,
      shadowInfo: shadowMap[shadow.trait] || shadowMap.ambition,
      compatibility: 70 + Math.floor(Math.random() * 29),
      scanDate: new Date().toISOString(),
      rawScores: scores,
      traitVector: buildVector(scores),
    };
  }

  return {
    getMaxPossible,
    normalizeTrait,
    calculateScores,
    determineArchetype,
    getTopTraits,
    generateCreatureId,
    buildVector,
    buildSoulCard,
  };
}

/** Cosine similarity between two equal-length vectors (0..1). Used by Phase 5 matching. */
export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length || a.length === 0) return 0;
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  if (na === 0 || nb === 0) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

/**
 * Deterministic, on-brand interpretation used when no AI key is configured.
 * Mirrors the original static card copy so the demo experience is coherent.
 */
export function templateInterpretation(card: SoulCard): SoulInterpretation {
  const a = card.archetype;
  const top = card.coreTraits[0];
  const en = `You are ${a.name}. Your dominant drive is ${top.label.toLowerCase()} (${top.val}%), held in tension with a ${card.shadow.trait} shadow. As ${card.dynamicInfo.en}, you seek ${card.valueInfo.en.toLowerCase()} — and your ${card.aesthetics[0] ? card.aestheticLabels[card.aesthetics[0].trait] : 'INDUSTRIAL'} aesthetic marks everything you make.`;
  const cn = `你是${a.nameCn}。最主导的驱动力是${top.cn}（${top.val}%），与你${card.shadow.trait}面的阴影彼此拉扯。作为${card.dynamicInfo.cn}，你追逐${card.valueInfo.cn}——而${card.aesthetics[0] ? card.aestheticLabels[card.aesthetics[0].trait] : 'INDUSTRIAL'}审美为你的所有作品打下印记。`;
  return { en, cn, source: 'template' };
}
