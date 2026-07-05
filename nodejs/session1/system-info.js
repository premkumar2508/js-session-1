const os = require('os')
console.log("Platform:", os.platform())
console.log("Architecture:", os.arch())
console.log("Hostname:", os.hostname())
console.log("Home directory:", os.homedir())
console.log("CPUs:", os.cpus().length)
console.log("Total memory (MB):", Math.round(os.totalmem() / 1024 / 1024))
console.log("Free memory (MB):", Math.round(os.freemem() / 1024 / 1024))

/* Real World Scenarios: 1. Cluster Splitting: A web backend can poll os.cpus().length and spin up an exact 
   matching scale of worker threads or child processes, optimizing multi-core scaling.
2. Graceful Degradation: If os.freemem() drops past a critical threshold, the runtime can 
   refuse secondary computing operations or throttle client traffic rather than crashing out of memory.
*/