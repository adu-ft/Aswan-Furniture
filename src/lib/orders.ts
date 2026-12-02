export interface StoredOrder {
  orderRef: string;
  createdAt: number;
  total: number;
  itemCount: number;
  status: 'confirmed' | 'cancelled';
}

const STORAGE_KEY = 'aswan_recent_orders';
export const CANCEL_WINDOW_MS = 24 * 60 * 60 * 1000;

export function getStoredOrders(): StoredOrder[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredOrder[]) : [];
  } catch {
    return [];
  }
}

export function savePlacedOrder(order: StoredOrder): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = getStoredOrders().filter((o) => o.orderRef !== order.orderRef);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([order, ...existing].slice(0, 10)));
  } catch {
    // Ignore storage quota errors
  }
}

export function canCancelWithin24Hours(createdAt: number, now = Date.now()): boolean {
  return now - createdAt <= CANCEL_WINDOW_MS;
}

export function getRemainingCancelLabel(createdAt: number, now = Date.now()): string | null {
  const remaining = CANCEL_WINDOW_MS - (now - createdAt);
  if (remaining <= 0) return null;
  const hrs = Math.floor(remaining / (60 * 60 * 1000));
  const mins = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
  return `${hrs}h ${mins}m left to cancel`;
}

export function cancelStoredOrder(orderRef: string): StoredOrder | null {
  const orders = getStoredOrders();
  const target = orders.find((o) => o.orderRef.toUpperCase() === orderRef.toUpperCase());
  if (!target || !canCancelWithin24Hours(target.createdAt)) {
    return null;
  }
  const updated: StoredOrder = { ...target, status: 'cancelled' };
  if (typeof window !== 'undefined') {
    try {
      const next = orders.map((o) =>
        o.orderRef.toUpperCase() === orderRef.toUpperCase() ? updated : o
      );
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return updated;
}
