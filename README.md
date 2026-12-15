# Varsha Chitlur · Personal website

A one-page animated portfolio (HTML, CSS, GSAP + ScrollTrigger). No build step.

## Editing your content

**All text lives in one file: [`content.js`](content.js).** You never need to touch the HTML.

On github.com:

1. Open `content.js` and click the ✏️ pencil icon.
2. Change, add or delete text (instructions are at the top of the file).
3. Click **Commit changes**. If GitHub Pages is on, the live site updates within a minute or two.

| To… | Do this in `content.js` |
| --- | --- |
| Change text | Edit the words between the quotes |
| Add a job, project, certificate… | Copy an existing `{ ... }` block, paste it after a comma, edit it |
| Remove one | Delete its `{ ... }` block and the comma after it |
| Hide a whole section | Make its list empty: `projects: [],` |
| Bold / italic | `**bold**`, `*italic*` |
| Add a goal or project | Follow the example in the comment above `goals` / `projects` |
| Change the photo | Replace `assets/varsha.jpg` (square image works best) |

If the page goes blank after an edit, a comma, quote or bracket is usually missing in `content.js`.

### Who can edit

Only people with **write access to this repository** can change the site. Visitors can only view it.
Check the list in **Settings → Collaborators** and keep it to just you. To guard against accidental
edits, you can also add a branch protection rule in **Settings → Branches**.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publishing on GitHub Pages

**Settings → Pages → Build and deployment → Deploy from a branch**, choose `main` and `/ (root)`, then Save.
The site appears at `https://varshachitlur.github.io/Profile/`.

## Files

| Path | What it is |
| --- | --- |
| `content.js` | **Your content: edit this** |
| `index.html` | Page shell |
| `css/style.css` | Design, dark/light themes, effects |
| `js/render.js` | Builds the page from `content.js` |
| `js/main.js` | Animations, theme toggle, background |
| `assets/vendor/` | GSAP 3.15.1 + ScrollTrigger (local copies) |

### Custom background (e.g. from Canva)

Export a design as `assets/bg.jpg` and add `class="has-custom-bg"` to the `<body>` tag in `index.html`.

### After editing

When you change `content.js`, `js/` or `css/` files, also bump the `?v=` number on their links in `index.html` (any new number, e.g. today's date). This makes browsers load the new version straight away instead of a cached copy.
