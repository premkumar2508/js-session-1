const fsPromises = require('fs').promises
const fsSync = require('fs')
const path = require('path')

const targetPath = path.join(__dirname, 'async-output.txt')

// 1. fs.promises Implementation
async function executeAsyncFileOperations() {
    try {
        await fsPromises.writeFile(targetPath, 'Written natively via async/await.')
        const content = await fsPromises.readFile(targetPath, 'utf8')
        console.log('[PROMISE READ]:', content)
    } catch (error) {
        console.error('File operation failed:', error)
    }
}
executeAsyncFileOperations()

// 4. Directory Reader Implementation
function analyzeDirectory() {
    console.log('\n--- Directory Analysis ---')
    const files = fsSync.readdirSync(__dirname)
    
    files.forEach(file => {
        if (path.extname(file) === '.js') {
            const stats = fsSync.statSync(path.join(__dirname, file))
            const sizeKB = (stats.size / 1024).toFixed(2)
            console.log(`${file}: ${sizeKB} KB`)
        }
    })
}
analyzeDirectory()