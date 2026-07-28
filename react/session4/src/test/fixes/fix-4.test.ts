import { test, expect, vi } from 'vitest'

/*VIOLATION: FAST and REPEATABLE.
 It hits a real network endpoint. Network calls are slow (not Fast). In CI (like GitHub Actions), localhost:5173 isn't running, so the fetch will crash (not Repeatable).
*/

//Intercept the global fetch API and force it to return fake data instantly
vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
  json: async () => [1, 2, 3, 4] 
}))

test('loads interns from API', async () => {
  const response = await fetch('http://localhost:5173/api/interns')
  const data = await response.json()
  expect(data).toHaveLength(4)
})