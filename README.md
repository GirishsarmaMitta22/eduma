# EDUMA — Smart Learning Platform 🚀

A modern, responsive, and highly smooth demo login and campus portal application for **EDUMA ("For Future")** built with React, Vite, Tailwind CSS, and Lucide Icons.

![EDUMA Logo](public/eduma-logo.jpg)

---

## ✨ Interface & Architecture

### 1. 🔝 Minimal Header Bar
- **Left**: Official **EDUMA Logo + Brand Name** ("EDUMA — For Future").
- **Right**: ONLY **"Download App"** button (triggers modal with QR Code, Google Play & Apple App Store links).

### 2. 🔐 Pure Student Login (Center Landing Card)
- **Admission Number**: Username input for student admission number (e.g. `EDM-2026-8842`).
- **Password**: Secure input with password visibility show/hide toggle.
- **Forgot Password**: Password reset modal via Admission Number.
- **Remember Me**: Device session checkbox with SSL badge.
- **Sign In Button**: Smooth authentication action.
- **Account Activation**: Toggle to register new student accounts.

### 3. ❓ Downside Sections (Below Login)
- **FAQs & Campus IT Helpdesk**: Searchable question accordion and 24/7 IT Support contacts (Toll-Free, Email, Office Location, Hours).
- **Institutional Footer**: Accreditation badges (ISO 27001, NAAC A++, NEP 2020), quick links, and copyright.

---

## 🛠️ Tech Stack

- **Frontend**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + Custom Glassmorphism & Mesh Gradients
- **Icons**: [Lucide React](https://lucide.dev/)
- **Effects**: Canvas Confetti & Keyframe Animations

---

## 🚀 Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

3. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🌐 Git Repository & Live Domain Deployment

Repository: **[https://github.com/GirishsarmaMitta22/eduma](https://github.com/GirishsarmaMitta22/eduma)**

### Free Live Domain Deployment (Vercel):
1. Sign in to [vercel.com](https://vercel.com) with GitHub.
2. Click **"Add New Project"** &rarr; Select `GirishsarmaMitta22/eduma`.
3. Click **"Deploy"** to receive an instant live URL (e.g. `https://eduma.vercel.app`).
