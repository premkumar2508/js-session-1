## Bug 1 — Validation rejects valid score

**Reproduce:**
Attempt to add an intern with a valid score of `85` using the UI form. It gets rejected with "Score must be 0-100".

**Isolate:**
The bug lives in `src/utils/intern-validation.ts` inside the `validateInternForm` function.

**Root cause:**
The hardcoded upper limit in the `if` statement was mistakenly changed from `100` to `10`.

**Fix:**
Change `if (score < 0 || score > 10)` back to `if (score < 0 || score > 100)`.

**Verify:**
Save the file, go back to the browser, enter `85` again, and click submit. The error no longer appears and the intern is successfully added to the list.

---

## Expected vs Actual — Add Intern Form

Scenario 1 (working):
  Input:    name='Rahul', score=85, role='Frontend', present=true
  Expected: Intern appears in the list with role label 'Frontend' and score 85.
  Actual:   Intern appears at the bottom of the list with exact matched details.

Scenario 2 (hypothetical bug):
  Input:    name='', score=85
  Expected: Validation error message 'Name is required' appears below the input.
  Actual:   No error appears, and a blank intern card is added to the list.

> **Comment:** Writing the Expected-vs-Actual statement forced me to think about the *exact* UI state changes (e.g., "message appears below the input") instead of just saying "it fails". It makes debugging much more precise.

---

## Bug 2 — Stack Trace Reading

**Error type and message:**
`TypeError: Cannot read properties of undefined (reading 'value')`

**First YOUR-code line in the trace (file and line number):**
`src/contexts/intern-context.tsx:42`

**What that line does:**
It attempts to map over the interns array and read `intern.nonExistentNested.value`.

**The caller (next YOUR-code line):**
`src/components/InternList.tsx:15` (where the context is consumed and rendered).

**Root cause (one sentence):**
The code tries to access a property (`value`) on an object (`nonExistentNested`) that does not exist on the Intern interface.

**Did you need to add any console.log to find this? Why or why not?**
No! The stack trace gave me the exact file, line number, and character column. A `console.log` would have been a waste of time.

---

## Task 2.2 — Root cause without running code

**What does the stack trace error say if this throws?**
`TypeError: Cannot read properties of undefined (reading 'name')`

**Under what exact condition does it throw?**
It throws if the `interns` array passed into the function is empty (`[]`), because `sorted[0]` will be `undefined`.

**Which line is the root cause line?**
`return top.name.toUpperCase()`

**Fix (one line):**
`return top?.name.toUpperCase() ?? 'NO INTERNS';`

---

## Task 3.1 — Console panel

**Error message shown:**
`TypeError: Cannot read properties of undefined (reading 'value')`

**File and line number from the clickable link:**
`src/contexts/intern-context.tsx:42`

**Did the line match what you expected from reading the stack trace?**
Yes, clicking the link in the Console jumped me directly to the exact broken line in the Sources panel.

---

## Task 3.2 — Network panel

**Successful request URL and status:**
`https://jsonplaceholder.typicode.com/users` — Status: 200 OK

**Response (first item or summary):**
An array containing 10 user objects (with id, name, username, email).

**Failed URL and status:**
`https://jsonplaceholder.typicode.com/usersxx` — Status: 404 Not Found

**What the Console shows when the fetch fails:**
`GET https://jsonplaceholder.typicode.com/usersxx 404 (Not Found)` displayed in red.

---

## Task 3.3 — Elements panel

**Element inspected:**
An individual intern card `<div>`.

**CSS class applied:**
`.intern-card`

**Property changed and what happened:**
I changed `background-color` to `red`. The card instantly turned red in the browser window.

**Did the source file change? Why not?**
No, the source file did not change. The Elements panel only manipulates the live DOM (Document Object Model) currently loaded in the browser's memory, not the files on the hard drive.

---

## Task 4.1 — Line breakpoint

**File and line where breakpoint was set:**
`src/hooks/useInternSearch.ts` on the line where `.filter()` runs.

**Variables in scope at pause:**
`search`, `interns` array, `i` (current iteration intern).

**Value of search term:**
`"Ra"`

**Number of interns in the array:**
`5`

**What changed after two Step Overs:**
The current iteration variable `i` updated to point to the next intern in the array to evaluate if it matched the search term.

---

## Task 4.2 — Conditional breakpoint

**Condition used:**
`i.name === 'Rahul'`

**How many times did the breakpoint fire?**
Exactly 1 time.

**How many times would a line breakpoint have fired?**
5 times (once for every item in the array).

**Why is a conditional breakpoint better for this scenario?**
Because loops are tedious to debug. Instead of clicking "Resume" 4 times manually just to find the exact iteration I care about, the conditional breakpoint stops execution *only* when the bug scenario occurs.

---

## Task 4.3 — Step controls

**Line where you started (file:line):**
`src/hooks/useInternForm.ts:25` (the call to `validateInternForm`).

**Function you stepped into:**
`validateInternForm(name, score)` inside `intern-validation.ts`.

**What did you see inside the function (variables, logic):**
I saw the exact `name` and `score` variables being evaluated against the guard clauses sequentially.

**After Step Out — where did execution return to:**
It immediately jumped back out to `useInternForm.ts:26`, assigning the returned error string to the `validationError` variable.

---

## Task 4.4 — Watch expressions

**Expressions added:**
`interns.length`
`name.trim()`

**Values at pause:**
`5` and `"Rahul"`

**Did any expression change value as you stepped? Which one and how:**
Yes, if I changed the input in the UI to `"  Rahul  "`, the `name.trim()` watch expression evaluated to `"Rahul"` instantly, stripping the whitespace before the code even ran that specific method.

**When is a watch expression more useful than hovering over a variable:**
It is incredibly useful when evaluating complex boolean logic (like `score >= 0 && score <= 100`) that doesn't exist as a standalone variable you can easily hover over.

---

## Task 5.1 — VS Code debugger

**launch.json URL used:**
`http://localhost:5173`

**File and line where you set the breakpoint:**
`src/hooks/useInternForm.ts` inside `submit()`.

**What inline values appeared when paused:**
Faded grey text appeared directly inside my code editor next to the variables (e.g., `name = 'Rahul'`).

**One thing the VS Code debugger shows that console.log cannot:**
It shows the *entire* Call Stack (every function that led up to this exact moment), and allows you to rewrite/fix the code in the exact same window where you are debugging.

---

## Task 6.1 — console.log audit

| File | Current log | Labelled? | Action |
|------|------------|-----------|--------|
| `useInternSearch.ts` | `console.log(stats)` | No | Removed. It was a leftover debug log. |
| `useInternForm.ts` | `console.log(error)` | No | Replaced with properly guarded Group Log. |

---

## Task 6.2 — Grouped logging

**Where you added it:**
Inside `submit()` in `useInternForm.ts`.

**What the Console output looks like:**
A collapsible group titled `submit() called` that contains nicely formatted objects for `Form State` and `Validation Error`.

**Is the guard important? What would happen without it in production?**
The `if (import.meta.env.DEV)` guard is absolutely critical. Without it, sensitive form data and internal app state would be spammed into the browser console in production, exposing details to end users and attackers.