// src/test/global-state-fixed.test.ts
//Comment: The fixed version satisfies the Independent and Repeatable principles.
import { test, expect } from 'vitest'

// Pure functions — no shared global state
function addItem(cart: string[], item: string): string[] {
  return [...cart, item]
}

/*function removeItem(cart: string[], item: string): string[] {
  return cart.filter((i) => i !== item)
}*/

test('cart starts empty', () => {
  const cart: string[] = []
  expect(cart).toHaveLength(0)
})

test('can add an item', () => {
  const cart: string[] = []
  const result = addItem(cart, 'Rahul')
  expect(result).toHaveLength(1)
})

test('can add two items', () => {
  let cart: string[] = []
  cart = addItem(cart, 'Rahul')
  cart = addItem(cart, 'Priya')
  expect(cart).toHaveLength(2)
})

test('cart is empty again', () => {
  const cart: string[] = []
  expect(cart).toHaveLength(0) // PASSES — because state is localized
})