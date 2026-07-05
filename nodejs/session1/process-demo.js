console.log("Node version:", process.version)// returns the compiled Node.js version. Useful for running runtime compatibility guard-clauses before boot.
console.log("Platform:", process.platform)//Identifies host operating system.Mandatory for adapting file path routes in os
console.log("Current directory:", process.cwd())//Returns the absolute system path where the node binary execution command was fired. Vital for locating relative assets.
console.log("Memory usage:", process.memoryUsage())//Returns an object detailing V8 heap allocation stats. Vital for predictive profiling against memory leaks.
const args = process.argv
console.log("All arguments:", args)
console.log("Your input:", args[2])
/*real scenario:Building command-line database migration utilities or custom build-step tools.*/
console.log("NODE_ENV:", process.env.NODE_ENV)
console.log("HOME:", process.env.HOME || process.env.USERPROFILE)
/*Storing database connection URIs, cryptographic secret keys, and merchant API tokens directly in raw files is a catastrophic security vulnerability. 
By placing them in system environment variables, secrets stay segregated from version control history, preventing exposure inside public git repositories.
*/