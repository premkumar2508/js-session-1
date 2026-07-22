const fs = require('fs')
const raw = fs.readFileSync('session1/data.json', 'utf8')
const data = JSON.parse(raw)
console.log("All users:", data.users)
console.log("First user:", data.users[0].name)
const interns = data.users.filter(u => u.role === 'intern')
console.log("Interns:", interns.map(u => u.name))

/*JSON.parse() deserializes a flat UTF-8 formatted string value into a dynamic, 
live, typed JavaScript Object memory map.
If the JSON source file contains a syntax anomaly (such as a trailing comma or unclosed brackets):
The V8 parsing engine instantly halts execution and throws a "SyntaxError: Unexpected token...".
In production systems, this requires defensive handling inside a try/catch architecture to prevent application crashes.
*/