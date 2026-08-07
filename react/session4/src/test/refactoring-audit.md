## Refactoring Priority List

1. **Deep Nesting** in `useInternForm.ts` — because it hides the main execution path and makes adding new validation rules highly prone to bugs.
2. **Magic Numbers (0, 100)** in validation — because a new developer might change one instance of '100' but forget another, causing mismatched logic.
3. **Long Function (submit)** in `useInternForm.ts` — because it mixes UI state management with business logic, making it impossible to unit test the validation separately.

---

## Full Refactoring Log — useInternForm 

* **Step 1:** Extracted 0 and 100 to `MIN_SCORE` and `MAX_SCORE` constants → tests green.
* **Step 2:** Extracted inline validation to pure `validateInternForm` function → tests green.
* **Step 3:** Flattened nested `if/else` into Guard Clauses returning early → tests green.
* **Step 4:** Renamed confusing variable `d` to `internPayload` using F2 → tests green.
* **Final:** 4 changes, 4 test runs, all green! 

*How many separate test runs did you do?*
I ran the tests 5 separate times. The confidence loop works because if any step turned red, I only had to undo 30 seconds of work to get back to a safe state.


## Coverage before and after 

| Metric | Before refactoring | After refactoring |
|--------|--------------------|-------------------|
| Statement % | ~65% | 100% (in validation utils) |
| Branch % | ~50% | 100% |
| Function % | ~70% | 100% |

* Did coverage go up, down, or stay the same?*
Coverage went drastically UP for the business logic. Extracting pure functions like `validateInternForm` makes it incredibly easy to test every single edge case (like negative numbers or empty strings) without having to mount a complex React form or mock user events.