# Showroom — Portfolio & Learning Showcase

**Showroom** is a Google Play Store-style portfolio web application where developers and creators can create an account, upload and manage their projects/works, and showcase their learnings and certifications in one clean, browsable hub.

> **Current Release:** `v1.0.0` (Frontend MVP with local browser storage)

---

## ✨ Features

* **Public Project Showcase:** Browse featured projects in a clean Play Store-style card grid with a detail modal for descriptions, tech stacks, source code, and live demo links.
* **Search & Category Filtering:** Filter projects by category (`All`, `Web Apps`, `Mobile`, `Systems`, `Security`) or search across projects, tech stacks, and certificates in real time.
* **Learnings & Certificates Section:** Dedicated display for earned certifications, courses, issuers, completion dates, and credential verification links.
* **Account Creation & Sign-In:** Includes a dedicated `login.html` page with Sign In / Create Account tabs and a Google Sign-In entry point (demo mode in `v1.0.0`).
* **User Dashboard:** Protected `dashboard.html` workspace to view project/certificate stats, add new projects and certificates, and delete entries.
* **Instant Sync (`localStorage`):** Projects and certificates added in the dashboard immediately sync and appear on the public `index.html` showcase.

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, JavaScript (ES6)
* **UI Framework:** Bootstrap 5 (via CDN)
* **Icons:** Font Awesome 6
* **Storage (v1.0.0):** Browser `localStorage` (with fallback mock data in `js/data.js`)
* **Tools:** Visual Studio Code, Git & GitHub

---

## 📂 Project Structure

```text
Showroom/
├── index.html          # Public Play Store-style showcase
├── login.html          # Sign in & create account page
├── dashboard.html      # Protected dashboard to add/manage works & certificates
├── css/
│   └── styles.css      # Custom styles & card hover effects
├── js/
│   ├── app.js          # Renders projects/certificates, search, filters & modal
│   └── data.js         # Initial sample projects and certificates
└── README.md
