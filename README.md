# TRIVOX POS website

Static site. No build step. Works on GitHub Pages.

## Host on GitHub (5 minutes)
1. Create a new repository, e.g. `trivox-pos`, and upload every file in this folder (keep `.nojekyll`).
2. Repository **Settings > Pages > Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`.
3. Your site goes live at `https://YOUR-NAME.github.io/trivox-pos/`.

## Admin panel (only you)
Open `https://YOUR-NAME.github.io/trivox-pos/#trivox-admin` and enter the key (1432).
Tabs: Release (APK, version, notes, minimum Android), Contact (phone, WhatsApp, email, address, hours, social links),
Content (announcement bar, hero text), Screenshots (gallery), Plans (pricing, hidden when empty), FAQ, Versions (remove old releases),
GitHub & security (repo, token, change the access key, import config). Use "Preview on site" to see changes before publishing.

To publish straight from the panel, create a GitHub **fine-grained token**:
GitHub > Settings > Developer settings > Fine-grained tokens > select only your repo >
Permissions: **Contents: Read and write**. Paste it and the repo name (`owner/name`) in the panel.
APKs are uploaded to a GitHub Release and the download button points to it.
No token? Use **Download config.json** and upload it to the repo by hand.

## Security note
GitHub Pages is static, so the key 1432 is checked in the browser and is only a hiding layer.
Real protection is your GitHub token: nobody can publish without it. Never put the token in the site files.

## Change the access key
Edit `KEY` at the top of `app.js`.

## New in this version
Dashboard (with APK download count), Design (brand colours, loading screen options, footer text), Sections (show/hide), SEO and maintenance mode, and a live preview window (Desktop/Tablet/Mobile) that updates as you type.
