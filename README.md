# IAPES · Navy homepage

This React project includes the full website with the redesigned homepage, header and footer. The nighttime team photo and the two-sided application banner are local WebP files. The page background is solid navy. The original page routes, form fields, authentication and data calls remain in place. New page links open at the top of the destination.

## Run on your computer

1. Extract the ZIP to a new folder. Keep your current project as a backup.
2. Open the folder containing package.json in VS Code.
3. Copy your existing IAPES .env.local file next to package.json. If you need to create it, make a copy of .env.example named .env.local. Fill in both values from your existing Supabase project.

   REACT_APP_SUPABASE_URL is your project URL.
   REACT_APP_SUPABASE_PUBLISHABLE_KEY is your browser publishable key.

   Keep the two variable names exactly as shown. Never use a secret or service role key in a React app. Restart the app after editing the file.

4. With Node.js and npm installed, open a terminal in this folder and run the following commands.

    npm install
    npm start

5. Open http://localhost:3000 if the browser does not open automatically.

For a production build, run npm run build with the same settings available. Use the existing IAPES Supabase project with its tables, functions, permissions and account configuration. The ZIP includes the frontend only. It contains no database export, account credentials or sample records.

## Design files

- src/Pages/Meetraj/Home.jsx contains the introduction, module cards and application steps.
- src/Components/Cta.jsx contains the application banner and links.
- src/Style/Meetraj/Home.css and Cta.css style these sections.
- public/images/intern-team.webp and public/images/intern-journey.webp come from the IAPES artwork. The site loads them locally.
- src/index.css holds the palette and the shared width. The page background is #041125.
- src/Style/fonts contains Inter and its SIL Open Font License.
- src/Style/Navy.css holds shared layout and module colours.
- src/Style/Nisar/CandidateLayout.css holds the candidate page styles.
- src/Style/Meetraj/Header.css and src/Style/Nisar/Footer.css hold the navigation and footer styles.

The preview screenshots are separate and use offline sample data. They do not confirm live sign-in or database connectivity.
