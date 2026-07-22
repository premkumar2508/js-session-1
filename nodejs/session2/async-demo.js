const fs   = require('fs')
const path = require('path')

const filePath = path.join(__dirname, 'output.txt')

console.log('1 — before sync read')
const data = fs.readFileSync(filePath, 'utf8')
console.log('2 — sync read done:', data.split('\n').length, 'lines')
console.log('3 — after sync read')

console.log('---')

console.log('4 — before async read')
fs.readFile(filePath, 'utf8', (err, data) => {
  if (err) throw err
  console.log('6 — async read done:', data.split('\n').length, 'lines')
})
console.log('5 — after async read (does not wait)')

/* 
Because Node.js operates on a single main thread, using synchronous methods (readFileSync) blocks 
the entire Event Loop. If a large file takes 2 seconds to read, every other user on the website 
is frozen for 2 seconds. Asynchronous methods offload the heavy lifting to the OS, allowing the 
main thread to keep answering other HTTP requests while waiting for the file to finish reading.
*/