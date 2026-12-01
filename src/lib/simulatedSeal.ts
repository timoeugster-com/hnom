import type { IsoDateTime, SimulatedSeal } from '../types/schema';

/**
 * 32-bit FNV-1a. Deliberately NOT a cryptographic hash: the seal in this demo
 * is illustrative only and is always rendered with a "Simulated / Demo" badge.
 */
function fnv1a(input: string, seed = 0x811c9dc5): number {
  let h = seed >>> 0;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/** Deterministic, clearly fake fingerprint, e.g. "DEMO-3f2a9c1e-7b04d2aa". */
export function demoFingerprint(content: string): string {
  const a = fnv1a(content).toString(16).padStart(8, '0');
  const b = fnv1a(content, 0x01234567).toString(16).padStart(8, '0');
  return `DEMO-${a}-${b}`;
}

/** Simulated ZertES/eIDAS-style seal: proves nothing, scoped to upload time only. */
export function createSimulatedSeal(content: string, sealedAt: IsoDateTime): SimulatedSeal {
  return {
    isSimulated: true,
    scope: 'UploadTimeOnly',
    sealedAt,
    demoHash: demoFingerprint(`${sealedAt}|${content}`),
  };
}
