import { useRef } from 'react'

/* OPTIONAL CHAINING
`inputRef.current?.focus()` handles the null check. `current` is null on the absolute first render 
before React has had a chance to mount the physical HTML input to the DOM. If you try to call 
.focus() on a null object without the `?`, the application will crash.
*/
function FocusInput() {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFocus(): void {
    inputRef.current?.focus()
  }
  function handleClear(): void {
    if (inputRef.current) {
      inputRef.current.value = ''
      inputRef.current.focus()
    }
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <input ref={inputRef} type="text" placeholder="Type something..." />
      <button onClick={handleFocus}>Focus Input</button>
      <button onClick={handleClear}>Clear and Focus</button>
    </div>
  )
}
export default FocusInput