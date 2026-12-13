# Physio Jaipur – Dr. Mehul Gupta

Static website (HTML, CSS, JS). No build step.

## Deploy: GitHub + Netlify
1. Create a new empty GitHub repo, then in this folder run:
   ```
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/physio-jaipur.git
   git push -u origin main
   ```
2. In Netlify: Add new site → Import an existing project → GitHub → pick the repo.
3. Build command: leave empty. Publish directory: `.` (already set in `netlify.toml`). Click Deploy.
4. Every `git push` to `main` redeploys automatically.

## Appointment form
Uses Netlify Forms. After the first deploy, open Netlify → Forms → `appointment` to see submissions.
Add email alerts under Forms → Form notifications.

## Before going live
- Replace `YOUR-SITE.netlify.app` in `index.html`, `robots.txt` and `sitemap.xml` with the real domain.
- Add photos: `images/dr-mehul-gupta.jpg` (square) and `images/dr-mehul-gupta-portrait.jpg` (portrait).
- Replace the three sample reviews with real Google reviews.
- Add the doctor’s degrees and years of experience (see the TODO comment in the About section).
- Confirm opening days and times with the client, then edit `OPEN_HOUR` / `CLOSE_HOUR` in `script.js`.
