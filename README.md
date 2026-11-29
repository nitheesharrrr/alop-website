
# Alop Website

Static, dependency-free website for Alop: https://nitheesharrrr.github.io/alop-website/

The public site is published from `dist/`. The Alop macOS app source is kept in a separate private repository.

## Structure

- `dist/index.html` — landing page
- `dist/privacy.html` and `dist/terms.html` — policy pages
- `dist/styles.css` and `dist/script.js` — design and interactions
- `dist/assets/` — site logo and screenshots
- `.github/workflows/deploy.yml` — GitHub Pages deployment

The site is static, uses local assets and relative paths, and needs no build step or paid service.

## Preview locally

From this folder, run:

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000/.

## Update and publish

1. Edit the files in `dist/`.
2. Commit and push the changes to the `main` branch of this website repository.
3. GitHub Actions publishes `dist/` to https://nitheesharrrr.github.io/alop-website/. You can also run the `Publish Alop site` workflow manually from the Actions tab.

To update screenshots, replace the relevant image in `dist/assets/` and preserve its filename, or update the corresponding reference in `dist/index.html`. Verify captures do not expose private desktop information.

The download button points to the public release in https://github.com/nitheesharrrr/alop-mac-download. The website repository contains no app source code.
