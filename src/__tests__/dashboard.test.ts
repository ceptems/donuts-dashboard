import { describe, expect, it } from 'vitest';
import { hydrateOrders } from '../shared/lib/mockData';
import { calculateSalesBuckets, calculateStatusCounts, topDonutFlavors } from '../features/dashboard/utils';
import { ORDER_STATUSES } from '../features/orders/constants';

const orders = hydrateOrders();

describe('dashboard metrics', () => {
  it('computes sales buckets', () => {
    const totals = calculateSalesBuckets(orders);
    expect(totals.today).to.be.at.least(0);
    expect(totals.week).to.be.at.least(totals.today);
    expect(totals.month).to.be.at.least(totals.week);
  });

  it('counts statuses for each status key', () => {
    const counts = calculateStatusCounts(orders);
    ORDER_STATUSES.forEach((status) => {
      expect(counts[status]).to.be.greaterThanOrEqual(0);
    });
  });

  it('returns top donut flavors sorted by quantity', () => {
    const top = topDonutFlavors(orders);
    for (let i = 1; i < top.length; i += 1) {
      expect(top[i - 1].quantity).to.be.at.least(top[i].quantity);
    }
  });
});
