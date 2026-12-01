/**
 * Pure Case Hub helpers (Pass 4).
 *
 * `findOrderOverlaps` only notices THAT two logged orders from different
 * authorities touch the same subject in overlapping periods. It never decides
 * how they interact, which one applies, or whether anything is wrong: that is
 * a question for a lawyer or Opferhilfe (see ORDER_OVERLAP_NEUTRAL_NOTICE).
 */
import type { AuthorityCase, LoggedOrder, MaintenanceEntry, OrderTerm } from '../types/schema';

export interface OrderRef {
  readonly caseRef: AuthorityCase;
  readonly order: LoggedOrder;
}

export interface OrderOverlap {
  readonly id: string;
  readonly first: OrderRef;
  readonly second: OrderRef;
  readonly sharedTerms: readonly OrderTerm[];
}

/** Inclusive date-range intersection on ISO calendar dates; a missing end is open-ended. */
export function periodsIntersect(a: LoggedOrder, b: LoggedOrder): boolean {
  const aEnd = a.endDate ?? '9999-12-31';
  const bEnd = b.endDate ?? '9999-12-31';
  return a.startDate <= bEnd && b.startDate <= aEnd;
}

export function findOrderOverlaps(cases: readonly AuthorityCase[]): OrderOverlap[] {
  const refs: OrderRef[] = cases.flatMap((c) => c.activeOrders.map((order) => ({ caseRef: c, order })));
  const overlaps: OrderOverlap[] = [];
  for (let i = 0; i < refs.length; i += 1) {
    for (let j = i + 1; j < refs.length; j += 1) {
      const first = refs[i]!;
      const second = refs[j]!;
      if (first.caseRef.id === second.caseRef.id) continue;
      const sharedTerms = first.order.terms.filter((term) => second.order.terms.includes(term));
      if (sharedTerms.length === 0 || !periodsIntersect(first.order, second.order)) continue;
      overlaps.push({ id: `${first.order.id}__${second.order.id}`, first, second, sharedTerms });
    }
  }
  return overlaps;
}

export interface LedgerTotals {
  readonly ordered: number;
  readonly received: number;
  /** Ordered minus received, never below zero. */
  readonly notYetReceived: number;
}

export function notYetReceived(entry: MaintenanceEntry): number {
  return Math.max(0, entry.amountDueChf - entry.amountReceivedChf);
}

export function ledgerTotals(entries: readonly MaintenanceEntry[]): LedgerTotals {
  return entries.reduce<LedgerTotals>(
    (t, e) => ({
      ordered: t.ordered + e.amountDueChf,
      received: t.received + e.amountReceivedChf,
      notYetReceived: t.notYetReceived + notYetReceived(e),
    }),
    { ordered: 0, received: 0, notYetReceived: 0 },
  );
}
