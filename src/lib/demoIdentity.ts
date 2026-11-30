/**
 * Simulated pseudonymous identity. Nothing here is sent anywhere or stored
 * beyond in-memory React state.
 */
import {
  PSEUDONYM_ADJECTIVES,
  PSEUDONYM_NOUNS,
  RECOVERY_PHRASE_LENGTH,
  RECOVERY_WORDS,
} from '../data/demoWords';

function randomIndex(max: number): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return (buf[0] ?? 0) % max;
}

function pick<T>(list: readonly T[]): T {
  const item = list[randomIndex(list.length)];
  if (item === undefined) throw new Error('Cannot pick from an empty list');
  return item;
}

/** e.g. "Calm Heron 27". */
export function generatePseudonym(): string {
  return `${pick(PSEUDONYM_ADJECTIVES)} ${pick(PSEUDONYM_NOUNS)} ${10 + randomIndex(90)}`;
}

export function generateRecoveryPhrase(): string[] {
  return Array.from({ length: RECOVERY_PHRASE_LENGTH }, () => pick(RECOVERY_WORDS));
}
