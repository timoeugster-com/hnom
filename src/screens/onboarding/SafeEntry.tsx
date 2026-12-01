import { DeleteEverything } from '../../components/DeleteEverything';
import { EasyText } from '../../components/EasyLanguage';
import { Button, Card, ScreenHeading } from '../../components/ui';
import { getLegalConstant } from '../../data/legalConstants';
import { useT } from '../../i18n';
import { dialNumberOf } from '../../lib/legal';
import { useSession } from '../../state/session';

export function SafeEntry() {
  const { t } = useT();
  const { dispatch, justWiped } = useSession();
  const helpline = getLegalConstant('HELPLINE_OHG_142');

  return (
    <div className="space-y-6">
      {justWiped && (
        <p role="status" className="rounded-md bg-oasis-sage-100 px-4 py-2 text-oasis-sage-900">
          {t.safeEntry.wipedNotice}
        </p>
      )}
      <div>
        <ScreenHeading>{t.safeEntry.title}</ScreenHeading>
        <div className="mt-2" data-testid="safe-entry-intro">
          <EasyText
            plain={<p className="text-oasis-slate">{t.safeEntry.intro}</p>}
            easy={<p className="text-lg">{t.safeEntry.easy.intro}</p>}
          />
        </div>
      </div>

      <Card>
        <EasyText
          plain={
            <>
              <h2 className="text-lg font-semibold">{t.safeEntry.deviceTitle}</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {t.safeEntry.deviceItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          }
          easy={
            <>
              <h2 className="text-lg font-semibold">{t.safeEntry.easy.deviceTitle}</h2>
              <ul className="mt-3 list-disc space-y-3 pl-5 text-lg">
                {t.safeEntry.easy.deviceItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          }
        />
        <p className="mt-4 rounded-md bg-oasis-sand p-3 text-sm">
          {t.safeEntry.stalkerwareAdvice(dialNumberOf(helpline))}
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">{t.safeEntry.quickExitTitle}</h2>
        <p className="mt-2">{t.safeEntry.quickExitBody}</p>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button variant="primary" onClick={() => dispatch({ type: 'createProfile' })}>
          {t.safeEntry.start}
        </Button>
        <DeleteEverything compact />
      </div>
    </div>
  );
}
