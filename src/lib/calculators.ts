// The math behind the free calculators. No page code in here, so `npm test` can check it.
const cents = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export interface Person { name: string; hours: number; points: number }

/**
 * Splits a pool by weight so the shares always add up to the pool.
 * Each share is the rounded running total minus the one before it, so nobody is off by more than a cent.
 */
export function splitTips(pool: number, people: Person[], method: 'hours' | 'points' | 'both') {
  const weight = (p: Person) => (method === 'hours' ? p.hours : method === 'points' ? (p.hours > 0 ? p.points : 0) : p.hours * p.points);
  const total = people.reduce((sum, p) => sum + weight(p), 0);
  let running = 0;
  return people.map((p) => {
    const before = total ? cents((pool * running) / total) : 0;
    running += weight(p);
    const share = total ? cents(cents((pool * running) / total) - before) : 0;
    return { ...p, share, perHour: p.hours ? share / p.hours : 0 };
  });
}

export interface Cake { ingredients: number; packaging: number; hours: number; pay: number; overhead: number; profit: number; cardFee: number; servings: number }

/** Percentages are whole numbers: 20 means 20%. Profit and the card fee are shares of the final price. */
export function cakePrice(c: Cake) {
  const time = c.hours * c.pay;
  const overhead = (c.ingredients + c.packaging + time) * (c.overhead / 100);
  const cost = c.ingredients + c.packaging + time + overhead;
  const kept = 1 - c.profit / 100 - c.cardFee / 100;
  if (kept < 0.001) return null;
  const price = cost / kept;
  return { time, overhead, cost, price, fee: price * (c.cardFee / 100), profit: price * (c.profit / 100), perServing: c.servings ? price / c.servings : 0 };
}

const DAY = 86_400_000;
const utc = (iso: string) => new Date(`${iso}T00:00:00Z`);

/** Days counted include the move-in day, or the move-out day. */
export function proratedRent(rent: number, iso: string, move: 'in' | 'out') {
  const d = utc(iso);
  const inMonth = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  const days = move === 'in' ? inMonth - d.getUTCDate() + 1 : d.getUTCDate();
  const whole = days === inMonth;
  const by = (daily: number) => ({ daily, amount: whole ? rent : cents(Math.min(rent, daily * days)) });
  return { days, inMonth, actual: by(rent / inMonth), thirty: by(rent / 30), year: by((rent * 12) / 365) };
}

export interface Pto { start: number; used: number; cap: number | null; perPayday: number; nextPayday: string; every: 'week' | '2weeks' | 'half' | 'month'; until: string }

/** Every payday from the next one up to and including the last day asked for. */
export function paydays(next: string, every: Pto['every'], until: string) {
  const first = utc(next), end = utc(until), days: Date[] = [];
  for (let i = 0; i < 600; i++) {
    let d: Date;
    if (every === 'week' || every === '2weeks') d = new Date(first.getTime() + i * (every === 'week' ? 7 : 14) * DAY);
    else {
      const months = every === 'month' ? i : Math.floor(i / 2);
      const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + months + 1, 0)).getUTCDate();
      d = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + months, Math.min(first.getUTCDate(), last)));
      if (every === 'half' && i % 2) d = new Date(d.getTime() + 15 * DAY);
    }
    if (d > end) break;
    days.push(d);
  }
  return days;
}

export function ptoBalance(p: Pto) {
  const count = paydays(p.nextPayday, p.every, p.until).length;
  let balance = p.start - p.used, lost = 0;
  for (let i = 0; i < count; i++) {
    const room = p.cap === null ? Infinity : Math.max(0, p.cap - balance);
    const earned = Math.min(p.perPayday, room);
    lost += p.perPayday - earned;
    balance += earned;
  }
  return { count, balance, earned: count * p.perPayday - lost, lost };
}

export const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
export const hours = (n: number) => `${n.toLocaleString('en-US', { maximumFractionDigits: 2 })} hour${Math.abs(n - 1) < 0.005 ? '' : 's'}`;
