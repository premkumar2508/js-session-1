# REST APIs — Session Activity Answers

## Section 1 — Reading Existing APIs

**Task 1.1 — Make your first GET request**
> **Comment:**
> *   **What is the status code?** 200 OK
> *   **What is the Content-Type header value?** `application/json; charset=utf-8`
> *   **How many users are returned?** 10 users.
> *   **What is the URL structure?** Collection (`/users`).

**Task 1.2 — Get a single resource**
*   **What status code did the second request return?** 404 Not Found
*   **What was in the response body for the 404?** An empty JSON object: `{}`
*   **What does this tell you about how this API handles "not found"?** It handles missing resources gracefully by returning a standard 404 HTTP status code and an empty JSON payload instead of crashing or returning an HTML error page.

**Task 1.3 — Use a query parameter**
*   **How many posts were returned?** 10 posts.
*   **Which part of the URL is the path? Which part is the query string?** 
    *   Path: `/posts`
    *   Query string: `?userId=1`
*   **Do both return the same results? Which URL style do you prefer and why?** Yes, both return the exact same 10 posts. Preferring `/users/1/posts` (path parameter) is better for strict parent-child relationships. The query parameter style (`/posts?userId=1`) is better for filtering, sorting, or searching a massive collection.

---

## Section 2 — HTTP Methods

**Task 2.1 — POST: Create a resource**
*   **What status code was returned?** 201 Created
*   **What is in the response body? What `id` was assigned?** The response body contains the payload you sent plus an auto-assigned ID. The `id` assigned is `101`.
*   **Did the `Location` header appear?** No, it does not appear (this is a flaw in JSONPlaceholder; REST best practices dictate a 201 should include a `Location` header with the new resource's URL).

> **Comment:** If you sent the exact same POST request a second time, a standard API would create a duplicate record with a new ID (e.g., 102). A strictly designed, idempotent API meant to prevent duplicates should return a **409 Conflict**.

**Task 2.2 — PUT: Replace a resource**
*   **What fields appear in the PUT response body vs the PATCH response body?** 
    *   PUT returns only the fields sent in the request along with the ID (it entirely replaces the resource). 
    *   PATCH returns the full object with *only* the `title` field modified, keeping the original `body` and `userId` intact.
*   **Why did PATCH only need one field in the body?** Because PATCH is specifically designed for partial updates.
*   **When would you choose PUT over PATCH in a real intern dashboard API?** Use PUT when an intern is editing their entire profile form and saving all fields at once. Use PATCH for a single-action toggle, like clicking a button to mark an intern as "Present".

**Task 2.3 — DELETE: Remove a resource**
*   **What status code was returned?** 200 OK (due to JSONPlaceholder's specific setup).
*   **What was in the response body?** An empty JSON object: `{}`
*   **Is 200 or 204 more appropriate for a successful DELETE? Why?** **204 No Content** is more appropriate. Since the resource is deleted, there is no body data left to return, which perfectly fits the 204 definition.

---

## Section 3 — Status Codes

**Task 3.1 — Map the codes**

| Scenario | Status code | Reason |
| :--- | :--- | :--- |
| GET /interns — 15 interns found | **200 OK** | Request succeeded and requested data is returned. |
| POST /interns — intern created successfully | **201 Created** | A new resource was successfully created. |
| DELETE /interns/42 — deleted, no body needed | **204 No Content** | Action succeeded, nothing to return in the payload. |
| GET /interns/9999 — this intern does not exist | **404 Not Found** | The resource identifier does not exist on the server. |
| POST /interns — request body is missing `name` field | **400 Bad Request** | The client sent malformed or incomplete validation data. |
| GET /interns — user is not logged in | **401 Unauthorized** | Missing or invalid authentication credentials. |
| GET /interns/42 — user is logged in but only admins can see this | **403 Forbidden** | Authenticated, but lacks the specific permissions/roles required. |
| POST /interns — database crashed | **500 Internal Server Error** | An unexpected backend failure occurred. |

**Task 3.2 — Spot the wrong status codes**
*   **Bug A (GET 99):** Should be **404 Not Found**, not 200.
*   **Bug B (POST intern):** Should be **201 Created**, not 200.
*   **Bug C (DELETE 42):** Better as **204 No Content**, omitting the body entirely.
*   **Bug D (Expired token):** Should be **401 Unauthorized**, not 403.

> **Comment:** Returning a 200 OK with an `{"error": "..."}` body is a bad practice because HTTP clients (like Axios or Fetch) rely on 4xx/5xx status codes to trigger their error handling (e.g., the `.catch()` block). If you return 200, the frontend assumes success, tries to render the missing data, and crashes.

---

## Section 4 — Parameters

**Task 4.1 — Path vs Query**
*   **Scenario A:** `GET /interns/42`
*   **Scenario B:** `GET /interns?role=Frontend`
*   **Scenario C:** `GET /interns?limit=5&sort=score_desc`
*   **Scenario D:** `GET /interns/42/attendance`
*   **Scenario E:** `GET /interns?name_like=Rahu`

**Task 4.2 — Headers in curl**
*   **Did the fake token cause a 401? Why not?** No, it returned 200. JSONPlaceholder is a mock API and simply ignores headers it doesn't enforce.
*   **In a real API, what would the server do?** The server's auth middleware would intercept the request, decode the token, check its signature and expiration, and block the request if invalid.
*   **Difference between 401 and 403:** 401 means "I don't know who you are" (Authentication). 403 means "I know who you are, but you aren't allowed to do this" (Authorization).

**Task 4.3 — Design the intern dashboard API**

| Action | Method | URL | Request body | Expected status |
| :--- | :--- | :--- | :--- | :--- |
| List all interns | GET | `/interns` | (none) | 200 |
| Get intern #7 | GET | `/interns/7` | (none) | 200 |
| Create a new intern | POST | `/interns` | `{name, role, score, isPresent}` | 201 |
| Update intern #7's score only | PATCH | `/interns/7` | `{score}` | 200 |
| Replace intern #7 entirely | PUT | `/interns/7` | `{name, role, score, isPresent}` | 200 |
| Delete intern #7 | DELETE | `/interns/7` | (none) | 204 |
| List interns with role = Backend | GET | `/interns?role=Backend` | (none) | 200 |
| Get all attendance for intern #7 | GET | `/interns/7/attendance`| (none) | 200 |

> **Comment:** Nesting under `/interns/{id}/attendance` is structurally better because attendance strictly belongs to an intern (a sub-resource). A top-level `/attendance` endpoint is only useful if the dashboard features a company-wide master attendance list independent of specific interns.

---

## Section 5 — curl Mastery

**Task 5.1 — Verbose debugging**
*   **Lines starting with `>`:** These are the request headers curl is sending to the server (e.g., `GET /users/1 HTTP/1.1`, `Accept: */*`).
*   **Lines starting with `<`:** These are the response headers returned by the server (e.g., `HTTP/1.1 200 OK`, `Content-Type`).
*   **The blank line:** This indicates the end of the HTTP headers and the start of the actual data payload (the JSON body).
*   **The `Host` header:** `jsonplaceholder.typicode.com`

**Task 5.2 — Chain requests (intermediate)**
> **Comment:** In a real application, the **service layer** (or API client layer) makes the HTTP requests. The UI component just dispatches an action (like `createIntern()`). The UI shouldn't handle raw HTTP status codes or URLs directly to maintain a clean separation of concerns.

**Task 5.3 — Error handling (stretch)**
*   **What happened when Content-Type was missing?** It still worked and returned a 201. A strict production API should reject it with a `415 Unsupported Media Type` or `400 Bad Request`.
*   **What status code did the 404 endpoint return?** `404 Not Found`.
*   **What should a production API return?** A standardized error envelope, such as RFC 7807 Problem Details (e.g., `{"status": 404, "title": "Not Found", "detail": "The requested endpoint does not exist."}`).

---

## Section 6 — Design Challenge

**Task 6.1 — Spot the design mistakes**
*   **Mistake A:** Uses a verb in the URL. **Fix:** `GET /interns`
*   **Mistake B:** Uses wrong HTTP method and a verb in the URL. **Fix:** `DELETE /interns/42`
*   **Mistake C:** Uses GET to create data and puts sensitive payload data in the query string. **Fix:** `POST /interns` with a JSON body.
*   **Mistake D:** Uses a verb in the URL. **Fix:** `PATCH /interns/42` with body `{ "score": 95 }`
*   **Mistake E:** Uses a query string to identify a specific resource instead of a path parameter. **Fix:** `DELETE /interns/42`

**Task 6.2 — Design a new resource**
*   **List all projects:** `GET /projects` (200)
*   **Get a specific project:** `GET /projects/{id}` (200)
*   **Create a project:** `POST /projects` (201)
*   **List all projects an intern is assigned to:** `GET /interns/{internId}/projects` (200)
*   **Assign an intern to a project:** `POST /projects/{projectId}/interns` with body `{"internId": 12}` (201)
*   **Remove an intern from a project:** `DELETE /projects/{projectId}/interns/{internId}` (204)

> **Comment:** Whether to use `POST /projects/{id}/interns` or `POST /interns/{id}/projects` depends on the context of the UI. If the user assigns interns while looking at a Project page, the Project is the "owner" (`/projects/{id}/interns`). If they assign projects while looking at an Intern's profile, the Intern is the owner (`/interns/{id}/projects`).
