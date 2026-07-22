/* COMPONENT ARCHITECTURE:
A React Component is a self-contained, reusable, independent chunk of code that returns 
a portion of the UI via TSX. Technically, it is a pure JavaScript function that handles 
its own rendering logic.
Why reuse is superior to copy-pasting HTML:
1. DRY (Don't Repeat Yourself) Compliance: Fix a bug or update a layout in one file, 
   and every single instance across your app updates instantly.
2. Maintainability: Separates distinct features into dedicated nodes instead of 
   creating 10,000-line monolithic HTML documents.
 */
function Greeting() {
  return (
    <div>
      <h2>Welcome to React</h2>
      <p>This is a separate component.</p>
    </div>
  )
}

export default Greeting