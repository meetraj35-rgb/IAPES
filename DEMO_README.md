# IAPES — Techstrota sample edition

Run `npm install` and `npm start`, then open http://localhost:3000. The Modules dropdown provides Candidate, Intern and Admin access without login. The existing theme and Resources dropdown are unchanged.

Fictional records are seeded automatically. The local client (`src/config/demoClient.js`) stores metadata in `iapes-techstrota-v1` in browser LocalStorage. Records in either `iapes-techstrota-v1` or `iapes-demo-v1` are rebranded on load. Legacy demo intern IDs are converted consistently across linked records. Fictional emails use the reserved `techstrota.example` domain; they are not company email accounts. The previous store is retained. Reset both stores with `localStorage.removeItem('iapes-techstrota-v1'); localStorage.removeItem('iapes-demo-v1'); location.reload();`.

The Techstrota labels do not make sample documents official. Certificates and offer letters are not official records; uploaded file contents are kept in memory until reload. Do not use real personal information or sensitive files. The original live Supabase connector remains in `src/config/supabase.live.js` and was not accessed. Restore authenticated routes and server-side access policies before production use.

Verification: `node scripts/check-demo.mjs` tests the local data client. Full React build and visual browser testing require installed npm dependencies.
