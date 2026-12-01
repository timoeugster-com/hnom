import { useT } from '../../i18n';
import { Home } from '../../screens/Home';
import { RecoveryCode } from '../../screens/onboarding/RecoveryCode';
import { SafeEntry } from '../../screens/onboarding/SafeEntry';
import { SignUp } from '../../screens/onboarding/SignUp';
import { WhoCanSee } from '../../screens/onboarding/WhoCanSee';
import { Capture } from '../../screens/capture/Capture';
import { Export } from '../../screens/export/Export';
import { CaseHub } from '../../screens/caseHub/CaseHub';
import { PassPlaceholder } from '../../screens/PassPlaceholder';
import { PatternView } from '../../screens/patterns/PatternView';
import { Settings } from '../../screens/Settings';
import { Vault } from '../../screens/vault/Vault';
import { useSession, type Screen } from '../../state/session';
import { EmergencyStrip } from './EmergencyStrip';
import { TabNav } from './TabNav';
import { TopBar } from './TopBar';

function ScreenView({ screen }: { screen: Screen }) {
  switch (screen) {
    case 'safeEntry':
      return <SafeEntry />;
    case 'signUp':
      return <SignUp />;
    case 'recoveryCode':
      return <RecoveryCode />;
    case 'whoCanSee':
      return <WhoCanSee />;
    case 'home':
      return <Home />;
    case 'settings':
      return <Settings />;
    case 'capture':
      return <Capture />;
    case 'timeline':
      return <Vault />;
    case 'patterns':
      return <PatternView />;
    case 'export':
      return <Export />;
    case 'caseHub':
      return <CaseHub />;
    case 'rights':
      return <PassPlaceholder screen={screen} />;
  }
}

/** Persistent safety chrome around whichever screen is active. */
export function AppShell() {
  const { lang } = useT();
  const { state } = useSession();
  return (
    <div lang={lang} className="app-root min-h-screen bg-oasis-paper text-oasis-ink">
      {/* App chrome (Demo banner, persona switcher, Quick-Exit, nav) is never printed. */}
      <header data-print-hide>
        <TopBar />
        <EmergencyStrip />
        {state.onboarded && <TabNav />}
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        {/* key: remount on every screen change so headings take focus. */}
        <ScreenView key={state.screen} screen={state.screen} />
      </main>
    </div>
  );
}
