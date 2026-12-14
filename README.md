# Prodesk IT – Digital Marketing Landing Page

A responsive landing page created as part of **Prodesk IT Sprint 1**. The goal of this project is to build a clean and professional website for Prodesk IT's digital marketing wing while following the sprint's design and development requirements.

## Live Demo

- **Live URL:[** Add your deployed Vercel URL here.](https://prodesk-it-landing-git-main-reshdev.vercel.app/)
- **Hosting:** Vercel
- **Repository:** Public GitHub repository

## Screenshots

### Desktop View

![Prodesk IT Landing Page](docs/screenshot.png)

![Prodesk IT Landing Page Mobile](docs/screenshotmobile.png)

![Desktop lighthouse score](docs/desktopscore.png)

![Moblie lighthouse score](docs/mobliescore.png)

## Features

### Phase 1 – Base MVP

- Responsive navigation bar with the Prodesk IT logo.
- Navigation links for Home, About, Services and Contact.
- Hero section with a headline, description and Get Started button.
- Three service cards:
  - Search Engine Optimization
  - Web Development
  - Performance Marketing
- Footer with copyright information and social links.
- Responsive layout for desktop and mobile screens.

### Phase 2 – UI/UX Enhancements

- Dark and light theme toggle.
- Hover effects on buttons and service cards.
- Sticky navigation bar.
- Mobile-friendly navigation menu.

### Phase 3 – Additional Improvements

- Tailwind CSS styling.
- Frosted-glass effect on the navigation bar.
- Additional performance and accessibility improvements.

*Note: Include Phase 3 here only if these features have actually been implemented.*

## Technologies Used

- HTML5
- CSS / Tailwind CSS
- Vanilla JavaScript
- Vercel
- Git and GitHub

## Project Structure

```text
prodesk-landing-page/
│
├── index.html
├── script.js
├── styles.css
├── src/
│   └── styles.css
├── assets/
├── docs/
├── package.json
├── build.mjs
├── Prompts.md
├── README.md
└── .gitignore
```

The `src/styles.css` file contains the Tailwind source styles, while `styles.css` is the compiled stylesheet used by the website.

*Adjust this structure to match the files actually present in your repository. Remove entries for files you don't have.*

## Running the Project Locally

### Requirements

- Node.js
- npm

### Steps

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder:

```bash
cd prodesk-landing-page
```

3. Install the dependencies:

```bash
npm install
```

4. Build the project:

```bash
npm run build
```

5. Open the website using a local development server or preview the generated build.

## Testing

The website should be checked on both desktop and mobile screen sizes.

Some of the things to test:

- Navigation links work correctly.
- Mobile navigation opens and closes properly.
- Dark and light mode work correctly.
- Buttons and hover effects behave as expected.
- All sections display properly on different screen sizes.
- Images load correctly.

Lighthouse results can be added here after running an actual audit using Chrome DevTools.

## Deployment

The project is deployed using **Vercel**.

To deploy:

1. Push the project to a public GitHub repository.
2. Import the repository into Vercel.
3. Configure the build command and output directory according to the project setup.
4. Deploy and check the live website.

## AI Usage

AI tools such as ChatGPT and Antigravity were used during development for guidance with CSS, JavaScript, debugging and understanding different implementation approaches.

The prompts and AI assistance used during development are documented in [Prompts.md](./Prompts.md).

## Author

**Reshal Ibrahim**

Prodesk IT – Trainee Engineer  
Employee ID: PDIT-INT-1319
