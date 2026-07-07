const path = require('path')

// __dirname returns the absolute path to the directory containing this exact file. 
// Use this to anchor all file operations so they never break regardless of where the terminal is executed.
console.log('Current directory:', __dirname)

// __filename returns the absolute path including the file itself.
console.log('Current file:     ', __filename)

// path.join safely builds a path string using the correct slashes for the host OS (\ for Windows, / for Mac/Linux).
const filePath = path.join(__dirname, 'data', 'users.json')
console.log('Joined path:', filePath)

// path.basename isolates the final file name from a long path string.
console.log('Basename:', path.basename('/home/user/notes.txt'))

// path.extname isolates the file extension (e.g., '.html'). Useful for validating uploaded file types.
console.log('Extension:', path.extname('index.html'))

// path.dirname isolates the folder path, stripping away the file.
console.log('Dirname:  ', path.dirname('/home/user/notes.txt'))

// Manual string concatenation — fragile
const manual = __dirname + '/data/users.json'
console.log('Manual:    ', manual)

// path.join() — safe across all operating systems
const joined = path.join(__dirname, 'data', 'users.json')
console.log('path.join: ', joined)

// path.resolve() — always returns an absolute path
const resolved = path.resolve('data', 'users.json')
console.log('Resolved:  ', resolved)

/* path.join() vs path.resolve()
  path.join() strictly stitches strings together left-to-right using the OS-specific separator. 
  path.resolve() acts like a sequence of 'cd' commands in a terminal. It processes paths from 
  right to left until an absolute path is constructed. If no absolute path is formed, it uses 
  the current working directory. Resolve is highly volatile depending on where the script is run.
*/