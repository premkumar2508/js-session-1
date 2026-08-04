const APP_NAME = import.meta.env.VITE_APP_NAME || 'Intern Dashboard';

if (!APP_NAME) {
  throw new Error(
    'config: VITE_APP_NAME is required. Add it to your environment variables.'
  )
}

export const config = { appName: APP_NAME }

// When does this check run — at import time, at first use, or on demand?
// At import time. This implements fail fast better because the app crashes immediately on startup if misconfigured, rather than failing randomly hours later when a user attempts an action.