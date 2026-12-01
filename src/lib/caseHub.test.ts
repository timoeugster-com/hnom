import { buildAuthorityCases, buildMaintenanceLedger } from '../data/demoPersonas';
import type { AuthorityCase, LoggedOrder } from '../types/schema';
import { findOrderOverlaps, ledgerTotals } from './caseHub';

const NOW = new Date('2026-11-30T12:00:00');

function order(id: string, terms: LoggedOrder['terms'], startDate: string, endDate?: string): LoggedOrder {
  return { id, kind: 'ContactRestriction', terms, startDate, endDate };
}

function authority(id: string, orders: LoggedOrder[]): AuthorityCase {
  return { id, agency: 'CivilCourt', fictionalCaseRef: `DEMO-ZH-2026-9${id}`, contactRole: 'CourtClerk', activeOrders: orders };
}

describe('findOrderOverlaps', () => {
  it('finds exactly the contact restriction × handover schedule overlap for persona B', () => {
    const overlaps = findOrderOverlaps(buildAuthorityCases('B', NOW));
    expect(overlaps).toHaveLength(1);
    const kinds = [overlaps[0]!.first.order.kind, overlaps[0]!.second.order.kind].sort();
    expect(kinds).toEqual(['ContactRestriction', 'HandoverSchedule']);
    expect(overlaps[0]!.sharedTerms).toEqual(['Contact']);
  });

  it('finds no overlap for persona A', () => {
    expect(findOrderOverlaps(buildAuthorityCases('A', NOW))).toEqual([]);
  });

  it('ignores orders with disjoint dates', () => {
    const cases = [
      authority('1', [order('x', ['Contact'], '2026-01-01', '2026-02-01')]),
      authority('2', [order('y', ['Contact'], '2026-03-01')]),
    ];
    expect(findOrderOverlaps(cases)).toEqual([]);
  });

  it('ignores orders that share no subject', () => {
    const cases = [
      authority('1', [order('x', ['Money'], '2026-01-01')]),
      authority('2', [order('y', ['Contact'], '2026-01-01')]),
    ];
    expect(findOrderOverlaps(cases)).toEqual([]);
  });

  it('ignores two orders of the same authority', () => {
    const cases = [authority('1', [order('x', ['Contact'], '2026-01-01'), order('y', ['Contact'], '2026-01-01')])];
    expect(findOrderOverlaps(cases)).toEqual([]);
  });
});

describe('ledgerTotals', () => {
  it('sums persona B’s fictional months', () => {
    expect(ledgerTotals(buildMaintenanceLedger('B', NOW))).toEqual({ ordered: 3600, received: 2800, notYetReceived: 800 });
  });

  it('is zero for persona A', () => {
    expect(buildMaintenanceLedger('A', NOW)).toEqual([]);
    expect(ledgerTotals([])).toEqual({ ordered: 0, received: 0, notYetReceived: 0 });
  });
});
