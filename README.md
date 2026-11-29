# Alop Website

Static, dependency-free website for Alop, prepared for the project URL:

`https://nitheesharrrr.github.io/alop-website/`

The design, copy, screenshot gallery, download destination, privacy page, and terms page are kept in `dist/`. GitHub Pages publishes the contents of `dist/` at the site root. The app project and app source code are not part of this website repository.

## Project structure

- `dist/index.html` — landing page and feature story
- `dist/privacy.html` and `dist/terms.html` — policy pages
- `dist/styles.css` and `dist/script.js` — responsive layout, motion, navigation, and gallery behavior
- `dist/assets/` — local logo and optimized website images
- `.github/workflows/pages.yml` — manual GitHub Pages deployment workflow

The site uses relative links for its local CSS, JavaScript, images, and policy pages. That keeps the assets working at the `/alop-website/` project path. No ChatGPT Sites URL, backend, database, account, paid service, external font, analytics, or third-party JavaScript dependency is required to render the website.

## Preview locally

From this folder, run:

```sh
python3 -m http.server 8000 --directory dist
```

Then open <http://localhost:8000/>. The site needs no build step or package installation.

## Publish with GitHub Pages

GitHub Pages is available on GitHub Free for public repositories. Keep the Alop macOS application source in its separate private repository; this website-only repository must be public for free Pages hosting.

1. Create an empty **public** repository named `alop-website` under `nitheesharrrr`. Do not initialize it with a README, license, or `.gitignore`.
2. From this `Website` folder, connect the new repository and push the site files:

   ```sh
   git remote add origin https://github.com/nitheesharrrr/alop-website.git
   git add .gitignore README.md .github dist
   git commit -m "Prepare Alop website for GitHub Pages"
   git push -u origin main
   ```

   If `origin` is already configured, keep it and check that it points to `nitheesharrrr/alop-website` before pushing. The `.openai/` folder is intentionally ignored; it belongs to the existing ChatGPT Sites project and is not needed on GitHub.
3. In the new repository, open **Settings → Pages** and choose **GitHub Actions** as the source.
4. Open **Actions → Deploy Alop website to GitHub Pages**, select the `main` branch, and choose **Run workflow**. The workflow is manual-only, so uploading the project will not publish it until you run it.
5. After the workflow succeeds, visit <https://nitheesharrrr.github.io/alop-website/>.

## Update the site

- Edit `dist/index.html` for page copy, sections, links, or captions.
- Edit `dist/styles.css` for layout, responsive breakpoints, colors, and reduced-motion behavior.
- Edit `dist/script.js` for navigation, scroll reveals, and gallery interactions.
- Put optimized images in `dist/assets/` and use relative paths such as `assets/example.webp`.
- Replace screenshots only with clear captures from the current Alop app. Check each capture for personal desktop details before including it.
- The download buttons point to the verified Alop 1.0.0 DMG release. Update the repeated links in `dist/index.html` only after confirming the new GitHub release URL.
- If app data handling changes, review `dist/privacy.html` and `dist/terms.html` as well.
- Commit and push website changes, then run the deployment workflow manually.

## Release details shown on the site

- Version: 1.0.0
- Requirements: macOS 14 Sonoma or later; Spotify desktop app required
- Download: <https://github.com/nitheesharrrr/alop-mac-download/releases/download/v1.0.0/Alop-macOS.dmg>
- The release is not Developer ID signed or notarized; the website explains the first-launch warning.

The website is a static recreation of the current Alop product site using the local website files and available Alop captures. It does not include or claim to copy ChatGPT Sites' internal source code.
