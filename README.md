# Use-Github-Copilot-to-Build-a-Simple-Application
# Static Portfolio Template

A simple, fast portfolio site (HTML/CSS/JS) that pulls your content from `data/content.json`.

## Quick start

Open `index.html` in a browser.

### Optional: run a tiny local server
Some browsers block `fetch()` from `file://`. If the page loads but content stays default, run a local server:

**Python**
```bash
python -m http.server 5173
```

Then open:
- http://localhost:5173

## Customize

Edit:
- `data/content.json` (name, bio, links, projects, experience)
- `css/styles.css` (colors, spacing, layout)

## Deploy (GitHub Pages)

1. In your repo: **Settings → Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` and folder `/ (root)`
4. Save, then wait for the Pages URL.