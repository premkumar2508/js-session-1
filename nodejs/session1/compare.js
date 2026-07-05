console.log("Node version:", process.version)
console.log("Platform:", process.platform)
//console.log(document.querySelector("h1")) ReferenceError: document is not defined

/*Node.js can execute that Browser JS cannot:
  1. Synchronous and asynchronous file I/O operations directly onto the physical disk (via 'fs' module).
  2. Spawning low-level web or network sockets to act as an HTTP web server (via 'http' or 'net' modules).
  3. Direct introspection and modification of host platform environments and memory management states (via 'process' and 'os').

Browser JS can execute that Node.js cannot:
  1. Access the layout engine or parse graphical document frameworks via the DOM tree (e.g., window, document, alert).
*/