import { NextResponse } from 'next/server';
import { QUESTIONS, ARCHETYPES } from '@/lib/soul-data';
import {
  createSoulEngine,
  templateInterpretation,
  type SoulCard,
  type SoulInterpretation,
} from '@/lib/soul-engine';

export const dynamic = 'force-dynamic';

interface ScanRequest {
  answers: (number | null)[];
}

function clampAnswers(answers: unknown): (number | null)[] {
  if (!Array.isArray(answers)) return [];
  return answers.slice(0, QUESTIONS.length).map((a) => {
    if (typeof a === 'number' && a >= 0 && a < 4) return a;
    return null;
  });
}

/**
 * Call an LLM for an evocative, on-brand interpretation.
 * Returns null on any failure so the caller can fall back to the template.
 */
async function aiInterpretation(card: SoulCard): Promise<SoulInterpretation | null> {
  const deepseekKey = process.env.DEEPSEEK_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  if (!deepseekKey && !openaiKey) return null;

  const isDeepseek = !!deepseekKey;
  const endpoint = isDeepseek
    ? 'https://api.deepseek.com/chat/completions'
    : 'https://api.openai.com/v1/chat/completions';
  const apiKey = isDeepseek ? deepseekKey! : openaiKey!;
  const model = isDeepseek
    ? process.env.DEEPSEEK_MODEL || 'deepseek-chat'
    : process.env.OPENAI_MODEL || 'gpt-4o-mini';

  const topTraits = card.coreTraits
    .concat(card.secondaryTraits)
    .map((t) => `${t.label} ${t.val}%`)
    .join(', ');

  const system = `You are the interpreting oracle of LOVE DOG INTERNATIONAL, a gothic-underground subculture collective. Voice: cryptic, romantic, industrial, a little dangerous. Write a short soul reading.`;
  const user = `Subject archetype: ${card.archetype.name} (${card.archetype.nameCn}).
Core/secondary traits: ${topTraits}.
Shadow: ${card.shadow.trait}. Relationship dynamic: ${card.dynamicInfo.en} (${card.dynamicInfo.cn}).
Value system: ${card.valueInfo.en} (${card.valueInfo.cn}).
Aesthetic: ${card.aesthetics.map((a) => card.aestheticLabels[a.trait]).join(' + ')}.

Return ONLY valid JSON with two fields:
"en": 2-3 sentence reading in English (max 60 words).
"cn": 2-3 sentence reading in Chinese (max 80 字).
No markdown, no code fences.`;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
        temperature: 0.9,
        response_format: { type: 'json_object' },
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const content: string = data?.choices?.[0]?.message?.content ?? '';
    const parsed = JSON.parse(content);
    if (typeof parsed?.en === 'string' && typeof parsed?.cn === 'string') {
      return { en: parsed.en, cn: parsed.cn, source: 'ai' };
    }
    return null;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  let body: ScanRequest;
  try {
    body = (await req.json()) as ScanRequest;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const answers = clampAnswers(body?.answers);
  if (answers.length < QUESTIONS.length) {
    return NextResponse.json(
      { error: `Expected ${QUESTIONS.length} answers, got ${answers.length}` },
      { status: 400 }
    );
  }

  const engine = createSoulEngine(QUESTIONS, ARCHETYPES);
  const card = engine.buildSoulCard(answers);

  const ai = await aiInterpretation(card);
  const interpretation: SoulInterpretation = ai ?? templateInterpretation(card);

  return NextResponse.json({
    card,
    vector: card.traitVector,
    interpretation,
  });
}
