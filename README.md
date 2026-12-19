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

## v4 notes
- The real app screens live in `shots/`. Replace or add screens from the admin panel (Screenshots tab) and edit captions there.
- GitHub setup is one time: open the admin from your github.io address, the repository is filled in automatically; paste the token once and press "Save & test connection". It is remembered on that device. Tick "Keep me signed in" to skip the key for 30 days.

## SEO and Google Search Console (v7)
Included: SEO meta tags, Open Graph / Twitter share card (`og-image.png`), JSON-LD structured data (app, organization, website, FAQ), `robots.txt`, `sitemap.xml` (with screenshots), web manifest, app icons and a branded `404.html`.

1. In the admin open **SEO & status**, check **Your website address** (for example `https://yourname.github.io/trivox-pos/`) and press **Save & update SEO files**. This rewrites the sitemap, robots file and page tags with your real address. It also runs every time you publish.
2. Go to https://search.google.com/search-console and add a **URL-prefix** property with that same address.
3. Choose a verification method:
   - **HTML tag**: copy only the `content` code and paste it into **Verification tag code**, then update SEO files, then press Verify.
   - **HTML file**: paste the file name (like `google1234abcd.html`) into **Verification file name**, update SEO files, then press Verify.
4. In Search Console open **Sitemaps** and submit `sitemap.xml`.
5. Open **URL inspection**, paste your address and press **Request indexing**.
Google usually lists a new site within a few days to a few weeks.
