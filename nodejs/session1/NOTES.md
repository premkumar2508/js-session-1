# Session 1: Node.js & npm Notes

## 1. What do the package.json fields mean?
- **name**: The official name of the project.
- **version**: The current version number (starts at 1.0.0).
- **description**: A quick summary of what the project actually does.
- **main**: The entry point of the app (usually the first file that runs).
- **scripts**: Custom terminal shortcuts. For example, typing `npm start` instead of writing out a long node command.
- **dependencies**: The external packages my code actually needs to run in production.
- **devDependencies**: Tools I only need on my local computer while coding.

## 2. Why are npm scripts useful for a team?
If an app is complex, booting it up might require setting environment variables, compiling files, and starting a server all at once. Instead of forcing every developer on the team to memorize a massive command like `NODE_ENV=dev npx tsc && node server.js`, we hide it inside a script. Then everyone simply types `npm run dev` and it works instantly.

## 3. dependencies vs devDependencies
- **dependencies** (like `dayjs`): The application will literally crash if this is missing. When we deploy our code to a live production server, npm installs these.
- **devDependencies** (like `nodemon`): These are helper tools. `nodemon` restarts the terminal automatically when I hit save. A live production server doesn't need to restart on save, so we put `nodemon` in devDependencies to keep the final production build lightweight.
git checkout nodejs/session1-activity
## 4. package.json vs package-lock.json
- `package.json` gives npm general instructions (e.g., "Install any dayjs version that starts with 1.11").
- `package-lock.json` locks down the *exact* version that was downloaded (e.g., exactly "1.11.21"). This ensures that when my teammate clones the repo tomorrow, they get the exact same code I have, preventing the classic "it works on my machine" bug.

## 5. npm install vs npm ci
- `npm install`: Reads `package.json` and downloads the packages. If it finds a newer safe version, it might update the lock file. We use this when building the app day-to-day.
- `npm ci` (Clean Install): Completely deletes the `node_modules` folder and installs exactly what is listed in `package-lock.json`. It will not update anything. We use this exclusively on production servers to guarantee a 100% identical, bug-free installation.