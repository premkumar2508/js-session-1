const path = require('path')
console.log("Directory name:", __dirname)
console.log("File name:", __filename)
const joined = path.join(__dirname, 'data', 'users.json')
console.log("Joined path:", joined)
console.log("Extension:", path.extname('index.html'))
console.log("Basename:", path.basename('/users/rahul/notes.txt'))
console.log("Dirname:", path.dirname('/users/rahul/notes.txt'))

/*
Manual string concatenation like `__dirname + '/data/users.json'` introduces severe vulnerabilities.
Windows uses backward slashes (`\`) as separators, while POSIX environments (Linux, macOS) utilize forward slashes (`/`).
Using path.join() delegates path serialization to Node's internal engine, which automatically sanitizes double slashes,
resolves relative modifiers (`../`), and inserts the correct OS-specific directory separator character.
*/