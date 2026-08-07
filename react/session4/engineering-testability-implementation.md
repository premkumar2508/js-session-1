
**Task 6.2 — FIRST audit after refactoring**

| Test | Fast? | Independent? | Repeatable? | Self-validating? | Timely? |
|------|-------|--------------|-------------|------------------|---------|
| `validateInternForm` tests | Yes | Yes | Yes | Yes | Yes |
| `useInternForm` hook tests | Yes | Yes | Yes | Yes | Yes |
| `SummaryBar` presentational tests | Yes | Yes | Yes | Yes | Yes |
| `filterInterns` utility tests | Yes | Yes | Yes | Yes | Yes |

> **Comment:** The `validateInternForm` and `SummaryBar` tests benefited the most. By stripping away React Context dependencies, their tests run faster.
