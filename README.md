# Mathumitha S — Animated Portfolio

A responsive portfolio website with a dark purple neon theme, animated typing text, scroll reveal, animated profile frame, project cards, and certificate preview modal.

## Files
- `index.html` — website content
- `style.css` — layout, colors, animations, responsive styles
- `script.js` — typing effect, mobile menu, scroll reveal, certificate viewer
- `assets/images/profile.jpg` — add Mathumitha's photo here
- `assets/resume.pdf` — add her real resume PDF here
- `assets/certificates/` — add internship certificate PDFs here

## Add the real photo
Copy her photo into `assets/images/` and rename it exactly:
`profile.jpg`

## Enable Resume Download
Copy the real resume PDF into `assets/` and rename it:
`resume.pdf`

## Add the 3 internship certificates
Copy the PDFs into `assets/certificates/` using these exact names:
1. `internship-full-stack-1.pdf`
2. `internship-full-stack-2.pdf`
3. `advanced-drone-technology.pdf`

The certificate View button opens a PDF preview modal and includes a download button. If you have different filenames, update each button's `data-file` in `index.html`.

## Run in VS Code
1. Extract the ZIP.
2. Open the `Mathumitha-Portfolio` folder in VS Code.
3. Recommended: install the **Live Server** extension.
4. Right-click `index.html` → **Open with Live Server**.

Use Live Server rather than opening the HTML directly because certificate and resume file checks use browser fetch requests.

## Before publishing
- Add the real profile photo, resume, and certificates.
- Check the LinkedIn and GitHub URLs.
- Confirm that the email and location displayed are correct.
- Skill bars are decorative and are not measured skill ratings.

This is a static front-end website. It does not require a backend or database.
