import { QUICK_EXIT_URL, quickExit } from './quickExit';

describe('quickExit', () => {
  it('targets the neutral MeteoSchweiz site', () => {
    expect(QUICK_EXIT_URL).toBe('https://www.meteoschweiz.admin.ch');
  });

  it('uses location.replace (no new history entry), never assign or href', () => {
    const fake = { replace: vi.fn(), assign: vi.fn(), href: '' };
    quickExit(fake);
    expect(fake.replace).toHaveBeenCalledWith('https://www.meteoschweiz.admin.ch');
    expect(fake.assign).not.toHaveBeenCalled();
    expect(fake.href).toBe('');
  });
});
