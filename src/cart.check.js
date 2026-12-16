import assert from 'node:assert/strict'
import { addLine, changeQty, lineKey, nextToken, totals } from './cart.js'

let cart = addLine([], { key: lineKey('Cappuccino'), unit: 119 })
cart = addLine(cart, { key: lineKey('Cappuccino'), unit: 119 })
cart = addLine(cart, { key: lineKey('Latte', 'Hazelnut'), unit: 149 })
assert.deepEqual(totals(cart), { count: 3, sum: 387 })
assert.equal(cart.length, 2, 'same item and options share one line')

cart = changeQty(cart, 'Cappuccino', -2)
assert.deepEqual(cart.map((l) => l.key), ['Latte|Hazelnut'], 'a line at zero is removed')

assert.equal(nextToken([]), 24)
assert.equal(nextToken([{ token: 30 }, { token: 27 }]), 31)
console.log('cart ok')
