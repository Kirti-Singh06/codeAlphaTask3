# Portfolio Site

A responsive personal portfolio template — vanilla HTML, CSS and JS, no build step, no dependencies. Sections: hero, about, skills, projects, resume/timeline, and contact.

## Files

```
index.html      page structure and content
style.css       all styling (design tokens at the top)
script.js       nav menu, scroll-spy, scroll-reveal animations, form handling
resume.pdf      placeholder résumé linked from the Download buttons
```

Open `index.html` directly in a browser to preview — no server required.

## Customize it

1. **Your info.** Open `index.html` and search for `EDIT:` comments — they mark every spot to replace: name, role, bio, project cards, experience/education, email, and social links.
2. **Your résumé.** Replace `resume.pdf` with your own file (keep the same filename, or update the two `href="resume.pdf"` links in `index.html`).
3. **Colors and fonts.** Everything is driven by the CSS variables at the top of `style.css` under `:root`. Change `--blue`, `--amber`, etc. there and it updates everywhere.
4. **The contact form.** It currently has no backend — submitting it just shows a local confirmation message and does not send anything anywhere. To make it actually deliver messages, the easiest options are:
   - **Formspree** (no backend code needed): create a free form at formspree.io, then change the `<form id="contactForm">` tag to `<form id="contactForm" action="https://formspree.io/f/yourFormId" method="POST">` and remove the `e.preventDefault()` line in `script.js`.
   - **Netlify Forms** (if deploying to Netlify): add `data-netlify="true"` and a hidden `<input type="hidden" name="form-name" value="contact">` to the form tag — Netlify detects and handles it automatically at deploy time.

## Deploy

### GitHub Pages
1. Push this folder to a GitHub repository.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to "Deploy from a branch", pick your main branch and the `/ (root)` folder.
4. Save — your site will be live at `https://yourusername.github.io/your-repo-name/` within a minute or two.

### Netlify
1. Go to [app.netlify.com](https://app.netlify.com) and choose **Add new site → Deploy manually**.
2. Drag this folder onto the upload area (or connect the GitHub repo for automatic redeploys on push).
3. Netlify gives you a live URL immediately; add a custom domain under **Site settings → Domain management** if you want one.

## Notes

- Animations respect `prefers-reduced-motion`.
- The nav, layout, and project grid are responsive down to ~360px wide.
- No external JS libraries — only two Google Fonts loaded via `<link>` in `index.html`.
