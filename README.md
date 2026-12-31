# devora — Shivani Darshan Lal Portfolio

Modern, dark-themed animated developer portfolio built with **pure HTML5, CSS3, and ES Module JavaScript** (zero build step, zero `npm install` needed).

## How to Run Locally
Simply **double-click `index.html`** to open it in your browser — or run a local server:

```bash
cd E:\portfolio\devora-portfolio
python -m http.server 5500
```
Then visit: `http://localhost:5500`

## How to Add New Deployed Links Later
Open **`js/data.js`** and find the `PROJECTS` array.
Whenever you deploy another project (like Home Rescue OS, EmployeePlus, etc.), just paste its URL into `liveUrl`:

```js
liveUrl: "https://your-deployed-link.vercel.app",
```

A glowing green **Live** badge and **Live Demo ↗** button will appear automatically on that project card and inside its Details modal!

## Current Verified Live Links Included
- **CampusCore — FYP Management**: https://fyp-management-system-swart.vercel.app
- **Smart Job Portal**: https://cute-klepon-ae4302.netlify.app/

## Updating Photo or CV
- Replace `assets/shivani-portrait.jpg` with any new portrait headshot.
- Replace `assets/Shivani_Darshan_Lal_CV.pdf` with any updated CV PDF.

## Deploy to Netlify / Vercel / GitHub Pages
- **Netlify (easiest)**: Drag and drop the `E:\portfolio\devora-portfolio` folder into [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel / GitHub Pages**: Push this folder to a GitHub repo and deploy with **Framework Preset: Other / None** (root directory `./`).

> **Contact Form Note**: The first time someone submits the form, [FormSubmit.co](https://formsubmit.co) sends a 1-click activation email to `shivanibatra978@gmail.com`. Click **Activate Form** once and all future messages will arrive straight in your inbox!
