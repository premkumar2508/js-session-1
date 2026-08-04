// Snippet A
// Pattern: Hard-coded dependency (Math.random, Date.now)
// Principle Violated: Repeatable (output changes every time)
// Fix: Inject time and random source as parameters with defaults.

// Snippet B
// Pattern: Side effect / Hidden global dependency (analyticsClient)
// Principle Violated: Independent (relies on an external module being configured)
// Fix: Inject the logger/analytics client as an argument.

// Snippet C
// Pattern: Does too many things / Side effects (network, routing, storage)
// Principle Violated: Fast & Independent (requires browser APIs and network)
// Fix: Separate pure payload creation from side-effect execution. Inject dependencies (fetch, navigate).

// Snippet D
// Pattern: Global state (module-level variable)
// Principle Violated: Independent / Repeatable (state leaks between tests)
// Fix: Make functions pure by passing the log array in and returning a new array.

// src/utils/generate-id.ts
export function generateInternId(
  now: () => number = Date.now,
  random: () => number = Math.random
): string {
  return `intern-${now()}-${random()}`
}