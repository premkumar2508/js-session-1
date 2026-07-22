const fs = require('fs').promises
const path = require('path')
const readline = require('readline')

const targetFile = path.join(__dirname, 'async-output.txt')

// 1. Task 1 — fs Promises Architecture with async/await
async function executeFileOperations() {
    try {
        await fs.writeFile(targetFile, 'Asynchronous data mapping payload via fs.promises.', 'utf8')
        const readContent = await fs.readFile(targetFile, 'utf8')
        console.log('[PROMISE SUCCESS] Content:', readContent)
    } catch (err) {
        console.error('[PROMISE FAIL]:', err.message)
    }
}

// 2. Task 3 — Readline Command-Line Interface Input Loop
function promptUser() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    rl.question('Please enter target profile identification string: ', (username) => {
        console.log(`Hello, ${username}! System access granted.`)
        rl.close()
    })
}

// Execution Loop Trigger
async function main() {
    await executeFileOperations()
    promptUser()
}

main()

/*
In Node.js CommonJS layout (`require`/`module.exports`), __dirname and __filename 
are globally exposed variables injected by the wrapper module context.
When you switch to ES Modules (`import`/`export`), these injections disappear.
Alternative architecture mapping fix inside ES modules:

import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
*/