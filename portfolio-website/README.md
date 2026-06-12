# Portfolio Website

A hand-built, multi-page portfolio. Plain HTML/CSS/JS — no build step, no cost to host.

## Files

| File | What it is |
|------|------------|
| `index.html` | Landing page (name, intro, quick links to projects) |
| `projects.html` | All projects, as cards |
| `about.html` | Bio, photo, interests, contact, résumé |
| `project-portfolio-website.html` | A finished example project detail page |
| `project-template.html` | Copy this for each new project |
| `style.css` | One stylesheet shared by every page |
| `main.js` | Mobile menu + active-link highlight |
| `images/` | Put your photos / screenshots here |

## 1. Make it yours

Open the `.html` files in any text editor (VS Code is free) and:

1. **Replace `Your Name`** everywhere with your real name. (In VS Code: Edit → Replace in Files, search `Your Name`.)
2. **Fix the links** — search for `yourusername`, `you@email.com`, and `City, Country` and replace them.
3. **Add your photo** — drop it in `images/` (e.g. `me.jpg`), then on `about.html` delete the `<div class="photo-placeholder">…</div>` line and uncomment the `<img class="about-photo" …>` line below it.
4. **Add your résumé** — save it in the folder as `resume.pdf`.
5. **Add thumbnails** — drop an image in `images/`, then swap a `<div class="placeholder">…</div>` for `<img src="images/yourfile.jpg" alt="">`.

## 2. Add a new project

1. Copy `project-template.html`, rename it (e.g. `project-pcb.html`).
2. Search for `FILL_ME` and replace each one.
3. In `projects.html`, copy one `<a class="card">…</a>` block, edit its text, and point its `href` to your new file.

## 3. Put it online for free (GitHub Pages)

1. Make a free account at github.com.
2. Create a new repository named **`yourusername.github.io`** (use your real GitHub username — this gives you a clean URL). Set it to **Public**.
3. On the repo page click **Add file → Upload files**, drag in *all* the files and the `images` folder, then **Commit changes**.
4. Go to **Settings → Pages**. Under "Branch" choose **main** / **root** and **Save**.
5. Wait ~1 minute. Your site is live at **`https://yourusername.github.io`** — share that link anywhere.

To update later, just upload changed files again (or use GitHub Desktop / git).

### Free alternatives
- **Netlify** (netlify.com) — drag the folder onto the dashboard; instant link.
- **Cloudflare Pages** (pages.cloudflare.com) — connect the GitHub repo; auto-deploys.

All three are free for a static site like this.
