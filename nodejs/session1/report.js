const fs = require('fs');
const path = require('path');
const dayjs = require('dayjs');

// 1. DYNAMIC PATHING (The fix for your earlier ENOENT errors)
// We anchor the path to the script's exact location on the hard drive.
const dataPath = path.join(__dirname, 'data.json');

function generateReport() {
    try {
        // 2. CLI ARGUMENT VALIDATION (Guard Clause)
        const targetRole = process.argv[2];
        
        if (!targetRole) {
            console.error("❌ Error: Missing role argument.");
            console.error("Usage: node report.js <role>");
            process.exit(1); // Exit the process with a failure code
        }

        // 3. FILE SYSTEM VALIDATION
        if (!fs.existsSync(dataPath)) {
            console.error(`❌ Error: Data file not found at ${dataPath}`);
            process.exit(1);
        }

        // 4. DATA INGESTION
        const rawData = fs.readFileSync(dataPath, 'utf8');
        const parsedData = JSON.parse(rawData);

        // 5. DATA FILTERING
        // We use .toLowerCase() on both sides to make the search case-insensitive.
        const matchedUsers = parsedData.users.filter(
            user => user.role.toLowerCase() === targetRole.toLowerCase()
        );

        // 6. OUTPUT FORMATTING
        console.log(`Report generated on: ${dayjs().format('DD MMM YYYY')}`);
        console.log(`Role: ${targetRole.toLowerCase()}`);
        console.log('---');
        
        if (matchedUsers.length === 0) {
            console.log("No users found matching that role.");
        } else {
            // Loop through the matched array and print the 1-based index, name, and ID
            matchedUsers.forEach((user, index) => {
                console.log(`${index + 1}. ${user.name} (ID: ${user.id})`);
            });
        }
        
        console.log('---');
        console.log(`Total: ${matchedUsers.length} user(s) found`);

    } catch (error) {
        // Catch any JSON parsing errors or unexpected runtime failures
        console.error("❌ Fatal System Error:", error.message);
        process.exit(1);
    }
}

// Boot the function
generateReport();