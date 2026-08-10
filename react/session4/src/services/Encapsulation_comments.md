# Engineering Principles: Encapsulation

## Section 1 — Spot the Violations (Audit)

**1. Which fields would a caller legitimately need to read? Which should never be visible?**
* **Legitimate to read:** Callers legitimately need to read `interns` (preferably returned as a read-only list) and `lastFetchedAt`. 
* **Never visible:** They should NEVER see or interact with `apiUrl` or `_localCache`.

**2. Which methods are internal helpers that callers should never call directly?**
* `_buildUrl` and `_updateCache` are strictly internal helpers used to format endpoints and manage local state. Callers should never execute these directly.

**3. Which module-level exports are implementation details that should not be exported?**
* `API_KEY` and `DEFAULT_LIMIT` are internal implementation details. Exporting them leaks configuration that the rest of the application has no business knowing about.

**4. If you moved from a REST API to a local JSON file — which lines would change, and would any callers break?**
* The `#apiUrl` field and the internal implementation of `loadAll()` would change. However, if the class is properly encapsulated, **no callers would break**. External callers only care about `getAll()` and `getById()`, which remain exactly the same regardless of where the data comes from.

---

## Section 5 — Design the Public Interface First (Session Logger)

**1. Could you switch from `Set<number>` to `Map<number, Date>` without changing the public interface?**
* Yes! Because the internal `#attendees` property is strictly private, we could completely rewrite the class to use a Map, a plain array, or even make a database call. The calling code interacting with the public interface (`recordAttendance`, `hasAttended`) would never have to change. 

**2. What would happen if you exposed the raw Set — which caller operations would bypass your interface?**
* If the raw Set was exposed, external callers could write `logger.attendees.clear()` or `logger.attendees.delete(1)`. This would bypass our intended public interface entirely, allowing them to mutate and destroy the class state uncontrollably. Returning a readonly snapshot prevents this.