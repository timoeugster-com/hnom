/**
 * Static guardrails from CLAUDE.md, checked on source text.
 * These are cheap tripwires, not a substitute for the Playwright suite.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = process.cwd();

function listFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? listFiles(full) : [full];
  });
}

const appSources = listFiles(resolve(ROOT, 'src'))
  .filter((f) => /\.(ts|tsx|css|html)$/.test(f))
  .filter((f) => !/\.test\.(ts|tsx)$/.test(f) && !f.includes(join('src', 'test')))
  .map((f) => ({ file: f, text: readFileSync(f, 'utf8') }));

const indexHtml = readFileSync(resolve(ROOT, 'index.html'), 'utf8');

function offenders(pattern: RegExp): string[] {
  return appSources.filter(({ text }) => pattern.test(text)).map(({ file }) => file);
}

describe('zero-history navigation', () => {
  it('never pushes or replaces browser history entries', () => {
    expect(offenders(/history\s*\.\s*(pushState|replaceState|push)\b/)).toEqual([]);
  });

  it('never navigates via hash, assign or href assignment', () => {
    expect(offenders(/location\s*\.\s*(hash|assign)\b/)).toEqual([]);
    expect(offenders(/location\s*\.\s*href\s*=/)).toEqual([]);
    expect(offenders(/href=["'{`]+#/)).toEqual([]);
  });

  it('Quick-Exit uses location.replace with the MeteoSchweiz URL', () => {
    const src = readFileSync(resolve(ROOT, 'src/safety/quickExit.ts'), 'utf8');
    expect(src).toContain("QUICK_EXIT_URL = 'https://www.meteoschweiz.admin.ch'");
    expect(src).toMatch(/loc\.replace\(QUICK_EXIT_URL\)/);
    expect(src).toMatch(/=\s*window\.location\)/);
  });
});

describe('in-memory only', () => {
  it('never uses browser storage', () => {
    expect(offenders(/\b(localStorage|sessionStorage|indexedDB)\b/)).toEqual([]);
  });
});

describe('calm Oasis tone', () => {
  it('uses no red / rose Tailwind colours', () => {
    expect(offenders(/\b(bg|text|border|ring|outline|from|to|via)-(red|rose)-\d/)).toEqual([]);
  });
});

describe('single source of legal facts', () => {
  it('UI code and copy contain no hard-coded emergency or helpline numbers', () => {
    const uiFiles = appSources.filter(({ file }) =>
      [join('src', 'components'), join('src', 'screens'), join('src', 'i18n'), join('src', 'App.tsx')].some((p) =>
        file.includes(p),
      ),
    );
    expect(uiFiles.length).toBeGreaterThan(0);
    const hits = uiFiles.filter(({ text }) => /(?<![\w-])(117|144|142|143|147)(?![\w-])/.test(text)).map((f) => f.file);
    expect(hits).toEqual([]);
  });

  it('UI code and copy contain no statute anchors', () => {
    const uiFiles = appSources.filter(({ file }) =>
      [join('src', 'components'), join('src', 'screens'), join('src', 'i18n')].some((p) => file.includes(p)),
    );
    expect(uiFiles.filter(({ text }) => /\b(Art\.|StGB|ZGB|AIG|OHG\s+Art)\b/.test(text)).map((f) => f.file)).toEqual([]);
  });
});

describe('notifications off by default', () => {
  it('never requests browser notification permission', () => {
    expect(offenders(/Notification\s*\.\s*requestPermission/)).toEqual([]);
    expect(offenders(/new\s+Notification\s*\(/)).toEqual([]);
  });
});

describe('no external fonts, CDN scripts or analytics', () => {
  const external = /(fonts\.googleapis|fonts\.gstatic|use\.typekit|cdn\.jsdelivr|unpkg\.com|cdnjs\.|googletagmanager|google-analytics|plausible\.io|segment\.(io|com)|mixpanel|hotjar|sentry\.io)/i;

  it('index.html loads nothing from another origin', () => {
    expect(indexHtml).not.toMatch(/<(script|link)[^>]+(src|href)=["']https?:\/\//i);
    expect(indexHtml).not.toMatch(external);
  });

  it('app sources reference no font, CDN or analytics hosts', () => {
    expect(offenders(external)).toEqual([]);
  });

  it('package.json has no analytics, telemetry or backend dependencies', () => {
    const pkg = JSON.parse(readFileSync(resolve(ROOT, 'package.json'), 'utf8')) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const names = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
    const banned = /^(@?sentry|posthog|mixpanel|@segment|react-ga|@vercel\/analytics|firebase|@supabase|express|fastify|koa|mongoose|prisma|@prisma|pg|mysql2?|sqlite3|openai|@anthropic-ai|axios)/;
    expect(names.filter((n) => banned.test(n))).toEqual([]);
  });
});

describe('no email collection', () => {
  it('has no email input fields', () => {
    expect(offenders(/type=["']email["']/)).toEqual([]);
  });
});
