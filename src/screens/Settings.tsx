import { DeleteEverything } from '../components/DeleteEverything';
import { QuietModeSwitch } from '../components/QuietModeSwitch';
import { Button, Card, ScreenHeading } from '../components/ui';
import { useT } from '../i18n';
import { useSession } from '../state/session';

export function Settings() {
  const { t } = useT();
  const { dispatch } = useSession();

  return (
    <div className="space-y-6">
      <ScreenHeading>{t.settings.title}</ScreenHeading>

      <Card>
        <h2 className="mb-3 text-lg font-semibold">{t.settings.quietModeTitle}</h2>
        <QuietModeSwitch />
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">{t.settings.notificationsTitle}</h2>
        <p className="mt-1" data-testid="notifications-status">
          {t.settings.notificationsStatus}
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">{t.settings.privacyTitle}</h2>
        <Button className="mt-2" onClick={() => dispatch({ type: 'navigate', screen: 'whoCanSee' })}>
          {t.settings.privacyLink}
        </Button>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">{t.settings.deleteTitle}</h2>
        <p className="mb-4 mt-1 text-oasis-slate">{t.settings.deleteBody}</p>
        <DeleteEverything />
      </Card>
    </div>
  );
}
