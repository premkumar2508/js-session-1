const os = require('os')

// os.platform(): Identifies the underlying OS kernel (win32, darwin, linux).
console.log('Platform:     ', os.platform())

// os.arch(): Identifies the CPU architecture (x64, arm64).
console.log('Architecture: ', os.arch())

// os.hostname(): Returns the network name of the host machine.
console.log('Hostname:     ', os.hostname())

// os.homedir(): Returns the current user's home directory path.
console.log('Home dir:     ', os.homedir())

// os.cpus().length: Counts the logical CPU cores available. Vital for spawning worker threads.
console.log('CPU cores:    ', os.cpus().length)

const totalMB = Math.round(os.totalmem() / 1024 / 1024)
const freeMB  = Math.round(os.freemem()  / 1024 / 1024)
console.log(`Memory: ${freeMB}MB free of ${totalMB}MB`)
const platform = os.platform()

if (platform === 'win32') {
  console.log('Running on Windows')
} else if (platform === 'darwin') {
  console.log('Running on Mac')
} else {
  console.log('Running on Linux')
}

const freePercent = Math.round((os.freemem() / os.totalmem()) * 100)
if (freePercent < 20) {
  console.log('Warning: Low memory —', freePercent + '% free')
} else {
  console.log('Memory OK —', freePercent + '% free')
}

/* Real-world Platform Checking
A Node CLI tool (like Angular CLI or React Native) might need to spawn a child process to 
clear the terminal. On Windows, the command is 'cls'. On Linux/Mac, the command is 'clear'. 
Checking os.platform() allows the script to execute the correct native OS command dynamically.
 */