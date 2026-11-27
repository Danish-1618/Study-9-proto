# Study 9 — Web Publishing & Deployment Guide

Because **Study 9** is a 100% static web application (HTML, CSS, and standard JavaScript ES Modules with no build tools or backend required), you can publish it online for **free** in just a couple of minutes.

> **Before You Publish:** Make sure you upload the **entire `study-9` folder contents** (`index.html`, `styles.css`, `app.js`, and the `data/` folder) keeping the exact folder structure intact (`index.html` must sit at the root of the deployed site).

---

## Option 1: Netlify Drop (Easiest — 30 Seconds, No Git Needed)

1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) and sign in (free account).
2. Open File Explorer to `C:\Users\Lenovo\.gemini\antigravity\scratch\`.
3. Drag the **`study-9`** folder directly onto the Netlify Drop zone in your browser.
4. Netlify uploads the files and gives you a live HTTPS URL (e.g., `https://study-9-app.netlify.app`) immediately.
5. *(Optional)* Go to **Site configuration → Change site name** to customize your URL.

---

## Option 2: GitHub Pages (Free, Great for Updates)

### Using GitHub Website (No command line required)
1. Sign in to [https://github.com](https://github.com) and click **New repository** (e.g., name it `study-9`, set to **Public**).
2. Click **uploading an existing file** on the repository page.
3. Drag **everything inside** `C:\Users\Lenovo\.gemini\antigravity\scratch\study-9\` (`index.html`, `styles.css`, `app.js`, and the `data` folder) into the upload area.
   - Make sure `index.html` is in the **top/root** of the repository, not inside a nested `study-9/` subfolder.
4. Click **Commit changes**.
5. Go to **Settings → Pages** in your repository:
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes and refresh **Settings → Pages** — your live URL (`https://<your-username>.github.io/study-9/`) will appear at the top!

### Using Git CLI (If Git is installed)
```powershell
cd "C:\Users\Lenovo\.gemini\antigravity\scratch\study-9"
git init
git add .
git commit -m "Initial Study 9 web app"
git branch -M main
git remote add origin https://github.com/<your-username>/study-9.git
git push -u origin main
```
Then enable **Settings → Pages → Branch: `main` / `/ (root)`** on GitHub.

---

## Option 3: Vercel or Cloudflare Pages

If you already use **Vercel** or **Cloudflare Pages** with GitHub:
1. Import your `study-9` GitHub repository.
2. Leave **Framework Preset** as **Other / None**.
3. Leave **Build Command** blank (or `none`).
4. Set **Output Directory** to `.` (or leave default root).
5. Click **Deploy**.

---

## Troubleshooting

### Blank page or `CORS / Failed to load module script` error when double-clicking `index.html`
- **Cause:** Modern browsers block `<script type="module" src="app.js">` on `file://` URLs for security.
- **Fix:**
  - When testing locally, always use a local HTTP server (`python -m http.server 8765 --bind 127.0.0.1` and visit `http://127.0.0.1:8765`).
  - Once deployed to Netlify, GitHub Pages, Vercel, or Cloudflare Pages, it runs over `https://` and works automatically for all visitors.

### 404 for `data/subjects-maths-science.js` after publishing
- **Cause:** The `data/` folder was not uploaded alongside `index.html`, or `index.html` was uploaded inside an extra nested folder.
- **Fix:** Confirm that at your live site URL:
  - `https://your-site.example/index.html` loads.
  - `https://your-site.example/data/subjects-maths-science.js` exists at the exact same relative level.

### Can users keep their study progress across visits?
- Yes! Progress is saved automatically in each visitor's browser via `localStorage` (`study9_progress_v1`).
- Visitors can also use **Save Study 9 Offline → Backup Study Progress (`.json`)** to transfer their progress between devices or browsers.
