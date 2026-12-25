# Dev Server & Verification Rules

A dev server is already running on localhost:3000. NEVER run `npm run dev`, `next dev`, `npm run build`, or `next build`. NEVER delete, move, or modify `.next` or `.next-dev`. NEVER start a second server on another port. To verify changes use only `npx tsc --noEmit` and `npm run lint`. If the UI looks broken, tell me to run `npm run dev:clean` instead of restarting servers yourself.
