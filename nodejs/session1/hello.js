const message = "Hello from Node.js"
console.log(message)
const fruits = ["apple", "banana", "mango"]
const upper = fruits.map(f => f.toUpperCase())
console.log(upper)
/*1. Browser JavaScript executes within a sandboxed engine. Its global object is 'window'. 
   Its primary purpose is UI rendering and DOM manipulation via Web APIs.
  2. Node.js is a standalone runtime executing outside the browser, powered by the V8 
   engine and libuv. Its global scope object is 'global'. It has direct bindings 
   to the OS, memory pools, network sockets, and file systems.*/


   /*REPL stands for Read-Eval-Print-Loop. It is an interactive command-line shell 
that reads user input, evaluates it via the JS engine, prints the evaluated 
result, and loops back to wait for the next command.
When to use it: Quick prototyping, testing isolated language syntax features, 
or inspecting immediate outputs of native JavaScript functions without creating physical files.
*/