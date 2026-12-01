import { useCallback, useState } from 'react';
import { AppShell } from './components/chrome/AppShell';
import { DisplayPrefsProvider } from './state/displayPrefs';
import { SessionProvider } from './state/session';

/**
 * "Delete everything" bumps `epoch`, which remounts <SessionProvider> and
 * every screen below it: all in-memory session state is discarded at once.
 * Language and display preferences (high contrast, sample easy language)
 * live outside it and are kept.
 */
export default function App() {
  const [epoch, setEpoch] = useState(0);
  const deleteEverything = useCallback(() => setEpoch((e) => e + 1), []);

  return (
    <DisplayPrefsProvider>
      <SessionProvider key={epoch} onDeleteEverything={deleteEverything} justWiped={epoch > 0}>
        <AppShell />
      </SessionProvider>
    </DisplayPrefsProvider>
  );
}
