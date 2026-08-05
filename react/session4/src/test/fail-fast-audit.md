## Silent Failure Priority List 
1. Empty catch block in `addIntern` [intern-context.tsx] — risk: App fails to save data but UI acts normal, leading to massive data loss and confused users.
2. Silent default in role parsing [intern-context.tsx] — risk: We inject 'Unknown' into the database silently, corrupting data integrity.
3. Returning null instead of throwing on `removeIntern` [intern-context.tsx] — risk: Clicking remove on an invalid ID does nothing silently, leaving the developer guessing why.

## Guard Clause Order — validateInternForm 
Before:
  1. Business Rule (regex / length check)
  2. Null check

After:
  1. Null/undefined check (typeof)
  2. Type check
  3. Range check (score 0-100)
Reason for reordering: Cheapest checks must run first to prevent expensive operations from running on `undefined` data and crashing natively.

## Error Message Audit 

| File | Current message | Answers all 3 questions? | Improved message |
|------|----------------|--------------------------|-----------------|
| `intern-validation.ts` | 'Invalid score' | No | 'validateInternForm: score must be 0–100, got: [score]' |
| `intern-context.ts` | 'Bad role' | No | 'validateInternPayload: role is required, got: undefined' |
| `intern-context.ts` | 'Not found' | No | 'removeIntern: no intern found with id=[id]' |

## 2am Test — validateInternForm 
Error message: `validateInternForm: score must be 0–100, got: -5`

* What I know from this message alone:
  - Which function failed: `validateInternForm`
  - What the rule is: score must be between 0 and 100
  - What was actually passed: `-5`
* What I would do next without reading any code:
  - Find the caller that passed `-5` to the form and figure out how negative numbers are bypassing the HTML `<input type="number">` bounds.
* Would the original message "Invalid score" have been enough? 
  - No, because I wouldn't know which function threw it, what the valid range is, or what exact bad data caused it. I would have to dig through the code at 2am.