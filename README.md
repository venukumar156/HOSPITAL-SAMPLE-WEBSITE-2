# CuraCare Clinic

A modern, responsive website for a multi-speciality healthcare clinic. Built with HTML5, CSS3 and vanilla JavaScript, served locally with Vite.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `about.html` | About Us |
| `departments.html` | Departments |
| `doctors.html` | Our Doctors |
| `facilities.html` | Facilities |
| `appointment.html` | Book Appointment |
| `testimonials.html` | Testimonials |
| `contact.html` | Contact Us |

## Project structure

```
CuraCare-Clinic/
├── index.html
├── about.html
├── departments.html
├── doctors.html
├── facilities.html
├── appointment.html
├── testimonials.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
├── vite.config.js
├── package.json
└── README.md
```

## Requirements

- Node.js 18 or newer (check with `node -v`)
- npm (installed with Node.js)
- Visual Studio Code (recommended)

## Running the project

From the project folder, run:

```bash
npm install
npm run dev
```

Vite starts a local development server and opens the site in your browser, usually at `http://localhost:5173`.

To create an optimised production build in the `dist/` folder, run:

```bash
npm run build
```

To preview that build locally, run:

```bash
npm run preview
```

## Opening and running in VS Code

1. Unzip `CuraCare-Clinic.zip` to a folder on your computer.
2. Open VS Code and choose **File → Open Folder…**, then select the `CuraCare-Clinic` folder (the one that contains `index.html` and `package.json`).
3. Open the integrated terminal with **Terminal → New Terminal** (or press `` Ctrl+` `` on Windows and Linux, `` Cmd+` `` on macOS).
4. Type `npm install` and press Enter. Wait for it to finish.
5. Type `npm run dev` and press Enter. Your browser opens the site.
6. To stop the server, click inside the terminal and press `Ctrl+C`.

Optional: install the **Live Preview** or **Live Server** extension from the VS Code marketplace for an alternative way to view the HTML files, but the Vite workflow above is the recommended one.

## Customising the site

- **Colours and fonts:** edit the variables at the top of `css/style.css` (under `:root`).
- **Interactivity:** all JavaScript lives in `js/main.js`. It handles the sticky header, mobile menu, scroll animations and form validation.
- **Images:** place your own photos in `images/` using the filenames referenced in the HTML (for example `images/hero-clinic.jpg`). If a file is missing, the page automatically loads a royalty-free fallback image from Unsplash.
- **Google Maps:** on `contact.html`, replace the `map-placeholder` block with your Google Maps iframe embed code.
- **Contact details:** the address, phone and email are placeholders. Update them on `contact.html` and in the footers.

## Forms

The appointment and contact forms validate input in the browser: required fields, email format, phone format, a valid future date, and a minimum message length. They are **demo forms**. Nothing is sent to a server unless you connect a backend (for example a form service, an API endpoint or an email provider).

## Notes

- All internal links work between the eight pages.
- The design is responsive for desktop, tablet and mobile screens.
- Respects the visitor's reduced-motion preference.
- Images are for demonstration. Use only images you have rights to, or royalty-free sources such as Unsplash or Pexels.
