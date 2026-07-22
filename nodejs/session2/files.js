const fs   = require('fs')
const path = require('path')

const filePath = path.join(__dirname, 'output.txt')

// writeFileSync overrides the entire file. If it doesn't exist, it creates it.
fs.writeFileSync(filePath, 'Line 1 — written by Node.js')
console.log('File written')

const content = fs.readFileSync(filePath, 'utf8')
console.log('Content:', content)

// appendFileSync adds data to the end of the existing file without destroying previous content.
fs.appendFileSync(filePath, '\nLine 2 — appended')
fs.appendFileSync(filePath, '\nLine 3 — appended again')

const updated = fs.readFileSync(filePath, 'utf8')
console.log('Updated:\n', updated)

/*
If you run readFileSync on a file that doesn't exist, the V8 engine throws a fatal ENOENT error 
and crashes the server. To handle this properly in production, wrap the read operation inside a 
try/catch block, or verify existence first using fs.existsSync().
 */