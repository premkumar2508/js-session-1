const fs   = require('fs')
const path = require('path')

const filePath = path.join(__dirname, 'data.json')

const raw   = fs.readFileSync(filePath, 'utf8')
const users = JSON.parse(raw)

// JSON.parse() converts a raw string of text into a live, interactive JavaScript Object/Array. 
// Without it, the data is just a dead string, and methods like .filter() or .length will fail.

console.log('All users:', users)
console.log('Total:', users.length)

const top = users.filter(u => u.score >= 90)
console.log('Top scorers:', top.map(u => u.name))

const avg = users.reduce((sum, u) => sum + u.score, 0) / users.length
console.log('Average score:', avg.toFixed(1))

// Add a new user
const newUser = { id: 5, name: 'Vikram', role: 'intern', score: 88 }
users.push(newUser)

const updated = JSON.stringify(users, null, 2)

// JSON.stringify takes 3 arguments: (data, replacer, spaces). 
// 'null, 2' forces the JSON to format with 2 spaces of indentation, making it human-readable. 
// Without it, the file would write as one massive, unreadable single line of text.

fs.writeFileSync(filePath, updated)
console.log('User added and file updated')

const currentData = JSON.parse(fs.readFileSync(filePath, 'utf8'))

const index = currentData.findIndex(u => u.name === 'Amit')
if (index !== -1) {
  currentData[index].score = 90
  fs.writeFileSync(filePath, JSON.stringify(currentData, null, 2))
  console.log('Amit score updated to 90')
}

/*
- Array.find() returns the actual object payload itself (e.g., { id: 3, name: 'Amit'... }).
- Array.findIndex() returns the integer index position of the item in the array (e.g., 2).
You MUST use findIndex() when you intend to modify or mutate the original array directly.
 */