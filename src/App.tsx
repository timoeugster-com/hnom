import { useCallback, useState } from 'react';
import { AppShell } from './components/chrome/AppShell';
import { SessionProvider } from './state/session';

/**
 * "Delete everything" bumps `epoch`, which remounts <SessionProvider> and
 * every screen below it: all in-memory session state is discarded at once.
 * Language (a display preference in <LanguageProvider>) is kept.
 */
export default function App() {
  const [epoch, setEpoch] = useState(0);
  const deleteEverything = useCallback(() => setEpoch((e) => e + 1), []);

  return (
    <SessionProvider key={epoch} onDeleteEverything={deleteEverything} justWiped={epoch > 0}>
      <AppShell />
    </SessionProvider>
  );
}
