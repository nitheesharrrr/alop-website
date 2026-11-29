# Alop Website

Static, dependency-free website for Alop: [Open the live site](https://nitheesharrrr.github.io/alop-website/).

## Download Alop for Mac

- [Download Alop-macOS.dmg](https://github.com/nitheesharrrr/alop-mac-download/releases/download/v1.0.0/Alop-macOS.dmg)
- [Visit the Alop installer repository](https://github.com/nitheesharrrr/alop-mac-download) for release notes and updates.

The app source code is kept in a separate private repository. This public repository contains only the website.

## Website structure

- `dist/index.html` — landing page
- `dist/privacy.html` and `dist/terms.html` — policy pages
- `dist/styles.css` and `dist/script.js` — design and interactions
- `dist/assets/` — site logo and screenshots
- `.github/workflows/deploy.yml` — GitHub Pages deployment workflow

The site is static, uses local assets and relative paths, and needs no build step or paid service.

## Preview on your Mac (optional)

`localhost` is only a local preview address visible on the same computer running the server. It is not the public site URL. To preview from a local copy of this repository, run:

```sh
python3 -m http.server 8000 --directory dist
```

Then open http://localhost:8000/ on that Mac. For everyone else, share https://nitheesharrrr.github.io/alop-website/.

## Update and publish

1. Edit the files in `dist/`.
2. Commit and push changes to the `main` branch of this website repository.
3. GitHub Actions publishes `dist/` to the live site. You can also manually run `Publish Alop site` from the repository's Actions tab.

To update screenshots, replace the relevant image in `dist/assets/` and preserve its filename, or update its reference in `dist/index.html`. Check captures for private desktop details before publishing.
