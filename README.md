# Portfolio

A Next.js portfolio. Deploys to Vercel with no terminal needed.

## Put it online (one time, ~5 min)
1. Create a new **empty** repo on GitHub (e.g. `portfolio`). Don't add a README.
2. In the repo: **Add file → Upload files**, then drag in *everything from this
   folder* (the `app/` folder, `public/` if present, and all the loose files like
   `package.json`). Commit.
3. Go to **vercel.com → Add New → Project → Import** your repo → **Deploy**.
   Vercel detects Next.js automatically — no settings to change.
4. You get a live URL. Done.

## Change anything later (no terminal)
Edit a file in GitHub's web UI → **Commit**. Vercel rebuilds and redeploys in
~30 seconds. Look for the lines marked `EDIT ME`.

## Where things live
- `app/data.js` — **edit this first.** Name, bio, links, skills, projects, journey, GitHub username, resume file. Empty links hide themselves.
- `app/page.js` — page layout and sections.
- `app/components/` — nav, scroll reveal, typing effect, counters, GitHub repo loader.
- `app/globals.css` — all styling. The `:root` block holds colours and fonts (light + dark).
- `app/layout.js` — browser-tab title and link-preview text.
- `public/` — put `resume.pdf` and your photo (`me.jpg`) here, then set `resumeFile` and `photo` in `data.js`.
