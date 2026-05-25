# GitHub Setup

This folder is the lean public distribution of Quetzalcoatlus Atlas. It
contains only the static site, local data bundle, and production imagery needed
by the live page.

## Create A Repository

From inside this folder, run:

```bash
git init
git add .
git commit -m "Initial Quetzalcoatlus Atlas site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/quetzalcoatlus-atlas.git
git push -u origin main
```

## Publish With GitHub Pages

1. Push this folder to a GitHub repository.
2. In GitHub, open `Settings` -> `Pages`.
3. Under `Build and deployment`, select `Deploy from a branch`.
4. Select the `main` branch and the `/ (root)` folder.
5. Save and wait for deployment.

The published URL will be:

```text
https://YOUR-USERNAME.github.io/quetzalcoatlus-atlas/
```

## Commit These Files

- `index.html`
- `app.js`
- `styles.css`
- `assets/`
- `data/`
- `.gitignore`
- `.nojekyll`
- `README.md`
- `GITHUB_SETUP.md`

No package installation, bundler, or server-side application is required.

## Quick Check Before Pushing

Run:

```bash
python3 -m http.server 8000
```

Open `http://127.0.0.1:8000/` and confirm the illustrations and interactive
sections load. GitHub Pages will serve the same relative paths.
