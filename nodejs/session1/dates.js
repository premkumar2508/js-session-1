const dayjs = require('dayjs')
console.log("Today:", dayjs().format('DD MMM YYYY'))
console.log("Day of week:", dayjs().format('dddd'))
console.log("Next week:", dayjs().add(7, 'day').format('DD MMM YYYY'))
console.log("Is before 2030?", dayjs().isBefore('2030-01-01'))

/*
When require('dayjs') is executed, Node initiates its Module Resolution Algorithm:
1. It looks to verify if 'dayjs' is a native core module (like 'fs' or 'path').
2. Since it is not, it drops into the local root directory's 'node_modules/' folder.
3. It searches for the 'dayjs' subdirectory, looks up its package.json manifest, and maps to the entry point binary.
*/