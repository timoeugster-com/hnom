import { useState } from 'react';
import { Button, Card, LegalRef, ScreenHeading } from '../../components/ui';
import { getLegalConstant } from '../../data/legalConstants';
import { MYTH_IDS, PATHWAY_IDS } from '../../data/rightsContent';
import { useT } from '../../i18n';
import { constantShort } from '../../lib/legal';
import { MythCard } from './MythCard';
import { PathwayCard } from './PathwayCard';
import { SupportDirectory } from './SupportDirectory';

/**
 * Know Your Rights & Support Hub (Pass 5). General information only: four
 * trauma-paced triage pathways, eight myth/reality cards, and a tiered
 * support directory. All state is local React state: no URL, no history.
 */
export function RightsHub() {
  const { t, lang } = useT();
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const generalInfo = getLegalConstant('EXPORT_GENERAL_INFO');

  return (
    <div className="space-y-8" data-testid="rights-hub">
      <div className="space-y-3">
        <ScreenHeading>{t.rights.title}</ScreenHeading>
        <p className="text-oasis-slate">{t.rights.intro}</p>
        <Card className="bg-oasis-sand">
          <div data-legal-ref={generalInfo.id} data-testid="general-info-note">
            <p>{constantShort(generalInfo, lang)}</p>
            <div className="mt-1">
              <LegalRef constant={generalInfo} />
            </div>
          </div>
        </Card>
        <Button variant="primary" onClick={() => setDirectoryOpen(true)} aria-haspopup="dialog">
          {t.rights.openDirectory}
        </Button>
      </div>

      <section aria-labelledby="rights-pathways" className="space-y-4">
        <div>
          <h2 id="rights-pathways" className="text-xl font-semibold">
            {t.rights.pathwaysHeading}
          </h2>
          <p className="mt-1 text-oasis-slate">{t.rights.pathwaysIntro}</p>
        </div>
        {PATHWAY_IDS.map((id) => (
          <PathwayCard key={id} id={id} />
        ))}
      </section>

      <section aria-labelledby="rights-myths" className="space-y-4">
        <div>
          <h2 id="rights-myths" className="text-xl font-semibold">
            {t.rights.mythsHeading}
          </h2>
          <p className="mt-1 text-oasis-slate">{t.rights.mythsIntro}</p>
        </div>
        <ul className="space-y-3">
          {MYTH_IDS.map((id, i) => (
            <MythCard key={id} id={id} index={i} />
          ))}
        </ul>
      </section>

      {directoryOpen && <SupportDirectory onClose={() => setDirectoryOpen(false)} />}
    </div>
  );
}
