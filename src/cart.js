// Pure cart maths for the order page. Checked by cart.check.js (npm run check).

export const lineKey = (...parts) => parts.filter(Boolean).join('|')

export function addLine(cart, line) {
  const hit = cart.find((l) => l.key === line.key)
  return hit ? cart.map((l) => (l === hit ? { ...l, qty: l.qty + 1 } : l)) : [...cart, { ...line, qty: 1 }]
}

export const changeQty = (cart, key, by) =>
  cart.map((l) => (l.key === key ? { ...l, qty: l.qty + by } : l)).filter((l) => l.qty > 0)

export const totals = (cart) =>
  cart.reduce((t, l) => ({ count: t.count + l.qty, sum: t.sum + l.qty * l.unit }), { count: 0, sum: 0 })

// Tokens start at #24 so a fresh demo doesn't open on order #1.
export const nextToken = (orders) => Math.max(23, ...orders.map((o) => o.token)) + 1
