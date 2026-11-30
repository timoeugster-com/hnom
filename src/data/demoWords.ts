/**
 * Neutral word lists for the simulated pseudonym and recovery phrase.
 * Demo only: a real recovery scheme would use a standard, much larger word list.
 */

export const PSEUDONYM_ADJECTIVES = [
  'Calm', 'Quiet', 'Gentle', 'Steady', 'Bright', 'Clear', 'Soft', 'Still',
  'Warm', 'Kind', 'Brave', 'Patient', 'Light', 'Silver', 'Green', 'Blue',
] as const;

export const PSEUDONYM_NOUNS = [
  'Heron', 'Willow', 'River', 'Meadow', 'Pine', 'Lake', 'Sparrow', 'Fern',
  'Cedar', 'Harbour', 'Lark', 'Birch', 'Moss', 'Brook', 'Wren', 'Linden',
] as const;

/** 64 short, unambiguous English words. */
export const RECOVERY_WORDS = [
  'acorn', 'amber', 'anchor', 'apple', 'arrow', 'autumn', 'basil', 'beacon',
  'berry', 'blanket', 'breeze', 'bridge', 'candle', 'canyon', 'cedar', 'clover',
  'cobalt', 'comet', 'copper', 'coral', 'cotton', 'daisy', 'delta', 'dune',
  'ember', 'falcon', 'feather', 'garden', 'ginger', 'glacier', 'harbor', 'hazel',
  'honey', 'island', 'ivory', 'jasmine', 'juniper', 'kettle', 'lantern', 'lemon',
  'lilac', 'maple', 'marble', 'meadow', 'mint', 'monsoon', 'nectar', 'oak',
  'olive', 'orbit', 'pebble', 'pepper', 'plum', 'quartz', 'ribbon', 'saffron',
  'shell', 'spruce', 'thistle', 'timber', 'tulip', 'velvet', 'walnut', 'zephyr',
] as const;

export const RECOVERY_PHRASE_LENGTH = 8;
