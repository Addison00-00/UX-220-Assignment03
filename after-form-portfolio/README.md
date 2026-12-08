# AFTER / FORM — UX220 Portfolio

A responsive, single-page portfolio starter inspired by architectural brutalism, editorial typography, and restrained cyberpunk colour.

## What's included

- `index.html` — portfolio content and named navigation sections
- `assets/css/styles.css` — Tailwind theme tokens, responsive layout, custom visual styling
- `assets/js/main.js` — mobile navigation, theme toggle, system theme preference, current year
- `ACCESSIBILITY-CHECKLIST.md` — AXE testing and screenshot steps

## 1. Put this into your GitHub repository

1. Open your copy of the instructor's `UX220assignment3starter` repository.
2. Download and unzip this project.
3. Upload the contents of this folder into the **root** of your repository. The root should contain `index.html`, `README.md`, and the `assets` folder.
4. If GitHub asks whether to replace the starter `index.html`, choose to replace it.
5. Commit the changes to the `main` branch.

## 2. Personalize before submitting

Search the files for `YOUR` and replace every placeholder:
- `YOUR NAME`
- `YOUR.EMAIL@example.com`
- `YOUR-GITHUB-USERNAME`
- `YOUR-LINKEDIN`

Then replace the sample project cards with your real Assignment 1 and Assignment 2 work:
- Project title
- What the assignment asked you to solve
- Your role and process
- Tools or methods used
- Final result / what you learned
- Your own screenshots or exported images

Do not leave the sample project placeholders in the final submission. Only list skills and software you can honestly demonstrate.

## 3. Turn on GitHub Pages

1. In your repository, open **Settings**.
2. Select **Pages** in the left sidebar.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`.
5. Click **Save**.
6. Wait for GitHub to publish. Your URL will usually be:
   `https://YOUR-GITHUB-USERNAME.github.io/UX220assignment3starter/`

If you renamed your repository, the URL will use the new repository name. Check Settings → Pages for the exact published URL.

## 4. Tailwind note

This starter uses the Tailwind CSS browser CDN so it can run as a static GitHub Pages site without a build step. The custom Tailwind theme maps `ink`, `paper`, `muted`, `accent`, and `line` to CSS variables. The CSS variables switch for dark mode. The initial theme follows `prefers-color-scheme`, and the visible theme button lets a visitor override it. A manual choice is saved in local storage.

For a production project, install Tailwind locally and compile the CSS instead of relying on the browser CDN.

## 5. Accessibility

Follow `ACCESSIBILITY-CHECKLIST.md`. Run axe DevTools on the published site, fix issues, and take a screenshot of the actual results. Do not claim a clean audit until you have run it yourself.
