// Single source of truth for the Soul Scanner question bank + archetypes.
// Loaded at build time from the legacy js/soul-scanner.js via a webpack `?raw`
// import, then parsed into typed arrays — no runtime copy, no transcription.
import soulSrc from '../js/soul-scanner.js?raw';
import { extractSoulArrays, type SoulQuestion, type Archetype } from './soul-engine';

const extracted = extractSoulArrays(soulSrc);

export const QUESTIONS: SoulQuestion[] = extracted.QUESTIONS;
export const ARCHETYPES: Archetype[] = extracted.ARCHETYPES;
