const fs = require('fs')
const path = require('path')
const dayjs = require('dayjs')
const DATA_PATH = path.join(__dirname, 'data.json')
try {
    const targetRole = process.argv[2]
    if (!targetRole) {
        console.error("CRITICAL ERROR: A target role parameter must be specified.")
        console.error("Usage: node report.js <role_name>")
        process.exit(1)
    }
    if (!fs.existsSync(DATA_PATH)) {
        throw new Error(`Data mapping target not found at: ${DATA_PATH}`)
    }
    const rawData = fs.readFileSync(DATA_PATH, 'utf8')
    const parsedData = JSON.parse(rawData)
    const matchedUsers = parsedData.users.filter(user => user.role.toLowerCase() === targetRole.toLowerCase())
    console.log(`Report generated on: ${dayjs().format('DD MMM YYYY')}`)
    console.log(`Role: ${targetRole.toLowerCase()}`)
    console.log('---')
    if (matchedUsers.length === 0) {
        console.log("No matching user records matching specified profile constraint found.")
    } else {
        matchedUsers.forEach((user, index) => {
            console.log(`${index + 1}. ${user.name} (ID: ${user.id})`)
        })
    }
    console.log('---')
    console.log(`Total: ${matchedUsers.length} user(s) found`)
} catch (error) {
    console.error(`System processing failure encountered: ${error.message}`)
    process.exit(1)
}