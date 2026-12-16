# Pearl Joy F. Felia — Portfolio

Personal portfolio website of **Pearl Joy F. Felia**, Information Technology Professional
(IT Support · Software QA & Documentation), based in Odiongan, Romblon, Philippines.

Apple-inspired dark premium design with a continuous purple galaxy background.

## Tech Stack

- HTML5
- CSS3 (custom properties, glassmorphism, responsive layout)
- Vanilla JavaScript (starfield canvas, scroll reveal, resume viewer, chat panel)
- Google Fonts (Inter)

No build step or dependencies — plain static files.

## Project Structure

```
pearl-portfolio/
├── index.html          # Page markup and content
├── css/
│   └── style.css       # All styles
├── js/
│   └── main.js         # All scripts
├── assets/
│   └── resume.pdf      # Downloadable resume
├── render.yaml         # Render.com deployment blueprint
└── README.md
```

## Run Locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy on Render.com

This site deploys as a free **Static Site** on [Render](https://render.com).

### Option A — Blueprint (uses `render.yaml`)

1. Push this repository to GitHub.
2. In the [Render Dashboard](https://dashboard.render.com/), click **New → Blueprint**.
3. Connect this repository. Render reads `render.yaml` and creates the static site.
4. Click **Apply** and wait for the first deploy.

### Option B — Manual

1. Push this repository to GitHub.
2. In the Render Dashboard, click **New → Static Site** and connect the repository.
3. Settings:
   - **Name:** `pearl-joy-felia`
   - **Branch:** `main`
   - **Root Directory:** *(leave blank)*
   - **Build Command:** *(leave empty — no build step)*
   - **Publish Directory:** `.`
4. Click **Deploy Static Site**.

Your site will be live at `https://pearl-joy-felia.onrender.com`.
Every push to `main` redeploys automatically.

## Contact

- Email: pearljoyfelia703@gmail.com
- LinkedIn: https://www.linkedin.com/in/pearl-joy-felia-152138331/
