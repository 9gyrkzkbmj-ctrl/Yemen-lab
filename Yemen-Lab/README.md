# Yemen Lab — Official Medical Laboratory Website

A premium, fully responsive, bilingual (**English LTR / Arabic RTL**) frontend website built exclusively with **HTML5, CSS3, and Vanilla JavaScript (ES6+)** following the **Yemen Lab Brand Guidelines Manual**.

> **Brand Tagline:** *"It is about Family."*

---

## Tech Stack

- **HTML5** (Semantic, accessible multi-page architecture)
- **CSS3** (Custom properties, CSS Grid, Flexbox, logical properties for seamless RTL/LTR support)
- **Vanilla JavaScript (ES6+)** (Modular architecture with zero frameworks, build steps, or compilation)
- **Google Fonts** (`Lato` for English, `Alexandria` for Arabic)

No React, Vue, Tailwind, Bootstrap, jQuery, Node backend, or build tools are required.

---

## Project Structure

```text
Yemen-Lab/
├── index.html
├── doctors.html
├── doctor-details.html
├── departments.html
├── department-details.html
├── packages.html
├── package-details.html
├── offers.html
├── about.html
├── contact.html
├── appointment.html
├── 404.html
├── assets/
│   ├── images/
│   └── logos/
├── css/
│   ├── style.css
│   ├── components.css
│   ├── animations.css
│   └── responsive.css
└── js/
    ├── translations.js
    ├── filters.js
    ├── departments.js
    ├── doctors.js
    ├── packages.js
    ├── offers.js
    ├── forms.js
    ├── animations.js
    ├── navigation.js
    └── main.js
```

---

## How to Run Locally

1. **VS Code Live Server:**
   - Open the `Yemen-Lab` folder in VS Code.
   - Right-click `index.html` and select **Open with Live Server**.
2. **Python Built-in HTTP Server:**
   ```bash
   cd "Yemen-Lab"
   python3 -m http.server 8080
   ```
   Then open `http://localhost:8080` in your browser.

---

## Content & Data Customization

All content is managed cleanly in local JavaScript files so you can replace demonstration placeholders with confirmed clinic data:

- **Doctors (`js/doctors.js`):** Update placeholder specialist profiles with verified doctor names, qualifications, and schedules.
- **Departments (`js/departments.js`):** Edit department descriptions, clinical services, and linked tests.
- **Tests & Packages (`js/packages.js`):** Replace `"Price Upon Inquiry"` placeholders and turnaround estimates with confirmed pricing and clinical protocols.
- **Offers (`js/offers.js`):** Replace demonstration campaigns with active Yemen Lab seasonal promotions.
- **Translations (`js/translations.js`):** Update or extend English and Arabic UI copy.

---

## Important Note on Forms

- **Contact & Appointment Forms (`contact.html`, `appointment.html`):** Perform client-side validation and generate frontend confirmation previews with direct WhatsApp links (`+967 785 712 799`). No data is stored or transmitted to a backend database.

---

## Quality Upgrade Notes

- **Performance:** All 8 photos re-compressed (5.4 MB → ~1 MB) with identical dimensions and filenames; hero image prioritised (`fetchpriority="high"`).
- **Robust details pages:** Opening `doctor-details`, `department-details` or `package-details` with an unknown `?id=` now shows a friendly bilingual "not found" state instead of silently showing the first item.
- **Testimonials carousel:** swipe/drag (touch + mouse, RTL-aware), dot pagination, keyboard arrows, auto-advance that pauses on hover/focus and respects *reduced motion*.
- **Stats:** count-up animation when scrolled into view (disabled for reduced-motion users).
- **Accessibility:** focus is moved into, trapped inside, and restored after the mobile menu and legal dialogs; dropdown `aria-expanded` stays in sync; `scroll-padding-top` keeps anchors clear of the sticky header; noscript fallback with phone number.
- **Visual fix:** decorative DNA pattern no longer overlaps headings.
- **SEO:** `theme-color` on all pages and `MedicalBusiness` JSON-LD structured data on the homepage.
- **Print styles** for clean printouts of packages and pages.
- Removed macOS junk (`.DS_Store`, `__MACOSX`).

> **Please verify before launch:** the contact e-mail is currently `ammar@yemanlab.com` (spelled "yemanlab"). If the real domain is `yemenlab.com`, update it in `js/translations.js`, `js/navigation.js`, `contact.html` and the JSON-LD block in `index.html`.
