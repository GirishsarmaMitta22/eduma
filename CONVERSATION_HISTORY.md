# EDUMA Project — Session & Development Conversation Log

**Repository**: `https://github.com/GirishsarmaMitta22/eduma`  
**Live Deployed Webpage**: `https://girishsarmamitta22.github.io/eduma/`  
**Application Name / Webpage Title**: `eduma.login`  
**Updated**: August 22, 2026  
**AI Pair Programmer**: Antigravity (Google DeepMind)

---

## 📋 Iteration 5 Updates: Deploy Webpage & Set Webpage Name to `eduma.login`

### User Request:
> "one request deploy the webpage and change the webpage name to eduma.login"

### Applied Changes:
1. **Webpage Name**:
   - Updated `<title>` in `index.html` to **`eduma.login`**.
   - Updated `package.json` project name to **`eduma.login`**.
2. **Deployment**:
   - Configured `base: './'` in `vite.config.js` for universal static hosting.
   - Added automated GitHub Actions deployment workflow in `.github/workflows/deploy.yml`.
   - Executed `npm run deploy` via `gh-pages` and successfully published production build to the `gh-pages` branch on GitHub.
   - Live URL: **`https://girishsarmamitta22.github.io/eduma/`**.

---

## 🛠️ Codebase Structure

```
eduma-app/
├── .github/
│   └── workflows/
│       └── deploy.yml              # Automated GitHub Pages CI/CD workflow
├── public/
│   ├── eduma-logo.jpg              # EDUMA logo
├── src/
│   ├── assets/
│   │   └── eduma-logo.jpg
│   ├── components/
│   │   ├── CampusFooter.jsx        # Institutional footer & trust badges
│   │   ├── DashboardView.jsx       # Post-login student portal
│   │   ├── DownloadAppModal.jsx    # QR & App Store download modal
│   │   ├── ForgotPasswordModal.jsx # Credential recovery via Admission Number
│   │   ├── HelpdeskFAQ.jsx         # Searchable FAQ accordion & 24/7 IT desk
│   │   ├── HeroBanner.jsx          # Brand showcase hero
│   │   ├── LoginForm.jsx           # Admission Number login with "Jump In" button
│   │   ├── RegisterForm.jsx        # Account registration with ID field
│   │   └── Toast.jsx               # Floating toast alerts
│   ├── App.jsx                     # Top navigation, "Welcome to EDUMA Learning", & Helpdesk
│   ├── index.css                   # Glassmorphism utilities & mesh gradients
│   └── main.jsx
├── index.html                      # Webpage title: eduma.login
├── netlify.toml                    # Netlify SPA routing
├── package.json                    # eduma.login & deploy scripts
├── README.md
├── tailwind.config.js
├── vercel.json                     # Vercel SPA routing
└── vite.config.js                  # Base relative path for hosting
```
