# Hrutvik Wadekar — QA/QC Portfolio

[View the portfolio](https://wizzacx.github.io/hrutvik/) · [Deployment history](https://github.com/wizzacx/hrutvik/actions)

Hrutvik Wadekar is a civil engineer and QA/QC coordinator based in Vaughan, Ontario. This interactive portfolio covers his work in construction inspection, site coordination, and materials testing.

## How it works

The site follows the calibration of a surveying instrument. A brief startup sequence establishes a benchmark. As the visitor scrolls, a spirit level tracks progress and the footer identifies the current sheet. At the contact section, the bubble centers and the **Approved** stamp appears.

The **Index** menu jumps directly to any of the eight sheets, from **00 · Datum** to **07 · Contact**. Visitors can skip startup with a click or keypress. With reduced motion enabled, the site skips startup, uses native scrolling, and displays headings immediately.

## Technical overview

| Layer | Implementation |
| --- | --- |
| Interface | React 19 and Tailwind CSS |
| Motion | GSAP ScrollTrigger for parallax, Lenis for smooth scrolling, Framer Motion for reveals |
| Typography | Self-hosted Archivo, Chivo, and Space Mono |
| Build and hosting | Vite generates the static files served by GitHub Pages |

This repository contains the **production build**. [`index.html`](./index.html) loads the compiled JavaScript, styles, and fonts in [`assets/`](./assets/). [`og.png`](./og.png) supplies the link preview. The portfolio runs entirely in the browser and requires no API, database, or environment variables.

## Preview locally

With Git and Python 3 installed, run the following commands from the directory where you want to clone the repository.

```sh
git clone https://github.com/wizzacx/hrutvik.git
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/hrutvik/](http://127.0.0.1:8000/hrutvik/). Serving the parent directory reproduces the `/hrutvik/` path used by GitHub Pages. On Windows, use `py -3` in place of `python3`.

## Publish an update

GitHub Pages serves the root of the `main` branch. The editable React source and build configuration are maintained separately.

1. Make content or layout changes in the source project. Generate a production build with relative asset paths or a Vite base of `/hrutvik/`.
2. Copy the **contents** of the build output into the repository root. Replace `index.html` and `assets/` together so the entry page references the correct version of every bundle.
3. Preview the update locally, then commit and push to `main`. Check [GitHub Actions](https://github.com/wizzacx/hrutvik/actions) for the Pages deployment.

### Release checklist

- [ ] Open the site in a fresh tab and check that startup can be skipped.
- [ ] Use **Index** to visit all eight sheets on desktop and mobile.
- [ ] Confirm that fonts and section bundles load without 404 errors.
- [ ] Enable reduced motion, reload, and check that headings appear without scrambling.
- [ ] Check the email and phone links, then select **Return to datum** to scroll back to the top.
