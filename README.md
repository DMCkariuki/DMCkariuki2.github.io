# Dominic Kariuki — Cloud & Network Security Portfolio

A responsive, static personal portfolio built with HTML, CSS and vanilla JavaScript.

## Preview locally
Open `index.html` in a browser. For a local web server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a **public** repository on GitHub named `DMCkariuki.github.io` (or use an existing public portfolio repository).
2. Upload the contents of this folder to the repository root. `index.html` must be at the root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to finish publishing. The site will be available at `https://dmckariuki.github.io/` if the repository is named exactly `DMCkariuki.github.io`. Otherwise, it will be `https://DMCkariuki.github.io/REPOSITORY-NAME/`.
7. Confirm the live site opens over HTTPS on desktop and mobile.

## Add your CV PDF
Copy your final CV PDF into `assets/` and name it exactly:

`Dominic-Kariuki-CV.pdf`

The CV download button automatically activates when that file is present.

## Before sharing publicly
- Confirm your name, email and profile links.
- Add your actual TryHackMe and Hack The Box profile URLs (currently the site links to their platforms, not individual profiles).
- Confirm the project repository link and add links to any completed lab reports.
- Replace or supplement project descriptions with your own screenshots and verified outcomes.
- Keep credentials, tokens, private IPs, personal data and sensitive lab details out of public screenshots.
- Check that each credential title and issuer matches the certificate you actually received.

## Files
- `index.html` — portfolio content
- `styles.css` — responsive dark navy/blue styling
- `script.js` — mobile navigation and CV-link activation
- `writeups/network-traffic-analysis.html` — introductory technical writeup
- `assets/favicon.svg` — site icon
