import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitTips, cakePrice, proratedRent, paydays, ptoBalance } from '../src/lib/calculators.ts';

const near = (a: number, b: number, by = 0.005) => assert.ok(Math.abs(a - b) <= by, `${a} is not ${b}`);

test('tips always add up to the pool, and nobody is off by more than a cent', () => {
  let seed = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 3000; i++) {
    const people = Array.from({ length: 1 + Math.floor(rnd() * 12) }, (_, k) => ({ name: `${k}`, hours: Math.ceil(rnd() * 40) / 4, points: Math.ceil(rnd() * 10) }));
    const pool = Math.round(rnd() * 200000) / 100;
    const out = splitTips(pool, people, 'both');
    near(out.reduce((s, p) => s + p.share, 0), pool, 0.0001);
    const total = people.reduce((s, p) => s + p.hours * p.points, 0);
    out.forEach((p) => near(p.share, (pool * p.hours * p.points) / total, 0.0101));
  }
});
test('tips match the paid workbook', () => {
  const team = [['Ana', 6.5, 10], ['Ben', 6, 10], ['Cleo', 7, 10], ['Dev', 5, 5]].map(([name, hours, points]) => ({ name, hours, points }) as any);
  assert.deepEqual(splitTips(698.35, team, 'both').map((p) => p.share), [206.33, 190.46, 222.2, 79.36]);
  assert.deepEqual(splitTips(100, [], 'hours'), []);
  assert.equal(splitTips(100, [{ name: 'a', hours: 0, points: 0 }], 'both')[0].share, 0);
});
test('cake price matches the paid workbook', () => {
  const c = cakePrice({ ingredients: 10.9032, packaging: 1.6, hours: 2.5, pay: 20, overhead: 10, profit: 20, cardFee: 3, servings: 12 })!;
  near(c.cost, 68.7535); near(c.price, 89.29); near(c.price - c.fee - c.cost, c.profit);
  assert.equal(cakePrice({ ingredients: 1, packaging: 0, hours: 0, pay: 0, overhead: 0, profit: 97, cardFee: 3, servings: 1 }), null);
});
test('prorated rent', () => {
  const m = proratedRent(1800, '2027-03-15', 'in');
  assert.equal(m.days, 17); near(m.actual.amount, 987.1); near(m.thirty.amount, 1020); near(m.year.amount, 1006.03);
  assert.equal(proratedRent(1500, '2027-02-01', 'in').thirty.amount, 1500);
  assert.equal(proratedRent(1500, '2028-02-29', 'out').actual.amount, 1500);
  assert.equal(proratedRent(1500, '2027-04-10', 'out').actual.amount, 500);
  assert.equal(proratedRent(1500, '2027-01-02', 'in').thirty.amount, 1500); // 30 of 31 days never costs more than the month
});
test('paydays and time off', () => {
  assert.equal(paydays('2027-01-08', '2weeks', '2027-12-31').length, 26);
  assert.equal(paydays('2027-01-15', 'half', '2027-12-31').length, 24);
  assert.deepEqual(paydays('2027-01-31', 'month', '2027-03-31').map((d) => d.toISOString().slice(0, 10)), ['2027-01-31', '2027-02-28', '2027-03-31']);
  const b = ptoBalance({ start: 20, used: 8, cap: null, perPayday: 80 / 26, nextPayday: '2027-01-08', every: '2weeks', until: '2027-03-31' });
  assert.equal(b.count, 6); near(b.balance, 12 + (6 * 80) / 26);
  const c = ptoBalance({ start: 38, used: 0, cap: 40, perPayday: 4, nextPayday: '2027-01-08', every: '2weeks', until: '2027-02-05' });
  near(c.balance, 40); near(c.lost, 10);
});
