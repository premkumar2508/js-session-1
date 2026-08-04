# Automation Audit — Intern Dashboard

**1. Coverage**
Overall statement coverage is above 80%. The file with the lowest branch coverage is `src/components/InternList.tsx` because conditional rendering states (like empty arrays) aren't fully covered by component tests yet.

**2. Speed**
The slowest individual test is the Playwright test `user fills the form and the new intern appears in the list` (~3000ms). It is slow because it fires up a real browser instance and waits for the actual DOM to paint and animate.

**3. Pyramid Shape**
Yes, the suite matches the test pyramid. We have a large base of Vitest unit tests, a middle tier of Component RTL tests, and a small peak of Playwright E2E tests. 

**4. Critical Paths**
1. Adding an intern.
2. Removing an intern.
3. Form validation preventing bad data.
All three of these are covered by Playwright E2E tests.

**5. What breaks silently**
If `intern-context.tsx` was broken and returned interns in reverse order, the Unit and Component tests would likely pass. Only an E2E or Component test specifically asserting the visual DOM order would catch this regression.