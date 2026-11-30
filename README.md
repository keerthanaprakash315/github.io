# One-page portfolio site

Everything is on one page. The tabs (Home, Experience, Education, Skills, Projects, Contact) are listed down the
left side, and a highlight slides to the tab for whichever section you are scrolling through. Each box slides into
place as it comes into view. On phones the sidebar becomes a top bar with a menu button. No build step, no frameworks.

## Files

```
index.html        All six sections and the six project detail windows
css/style.css     Colors, fonts and layout (colors and fonts are at the top)
js/main.js        Scroll animations, active menu link, project windows
assets/fonts/     The Poppins font, bundled so the site looks the same on every device (leave as is)
assets/images/    Put your photos, renders and plots here
assets/resume.pdf Add your resume here (the "Download CV" buttons link to it)
```

## Fill it in

1. Open `index.html` in a text editor and search for `[` to find every placeholder.
   Also replace `Your Name`, `you@example.com` and the LinkedIn address.
2. **Images:** put files in `assets/images/`, then replace a placeholder like
   `<div class="ph">[Portrait photo]</div>` with
   `<img src="assets/images/portrait.jpg" alt="Short description">`.
3. **Experience:** each role is one `<li class="t-item">` block. Copy a block to add one. They alternate left and
   right automatically. Change `data-reveal="left"` or `"right"` if you want a different slide direction.
4. **Education:** one box. The coursework list opens when clicked. To list a second degree, add another line inside the box.
5. **Skills:** each group is a box with four tiles. Add a tile by copying a `<li class="skill">` line.
   To show a logo instead of the `+`, use `<span class="ico"><img src="assets/images/skill.svg" alt=""></span>`.
6. **Projects:** each card has a "View details" button that opens a full write-up window
   (the `<dialog id="p-...">` blocks at the bottom of the file). The sections inside each window are:
   executive summary, results, experience/learnings/skills, motivation, then technical details
   (CAD models, engineering drawings, bill of materials, code samples). Delete any block a project does not need.
7. **Typed job titles** in the home section: edit `data-words="[Job title one]|[Job title two]|..."`.

## Change the look

- Colors and fonts: the variables at the top of `css/style.css` (`--accent`, `--accent-2`, `--font`).
- Animation speed: the `transition` values under "Scroll reveal" in `css/style.css`.
- The site follows each visitor's light or dark setting, and reduces motion for people who have asked for that.

## Preview on your computer

Open `index.html` in a browser.

## Publish or update on GitHub Pages

First time: create a public repository named `your-username.github.io`, upload everything in this folder
(the contents, not the folder itself), then Settings > Pages > Deploy from a branch > `main` > `/ (root)`.

Replacing the earlier multi-page version:
1. In your repository, click **Add file > Upload files** and drop in `index.html`, the `css` folder, the `js` folder
   and `README.md`. Files with the same name are replaced.
2. The old `projects.html`, `work.html` and `projects` folder are no longer used. Leaving them does no harm, but you can
   delete each one (open it, click the three dots, then Delete file).
3. Commit the changes and wait a minute or two. Refresh the page with Ctrl+Shift+R (Cmd+Shift+R on Mac) if you still see the old site.
