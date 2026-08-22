# EDUMA — Smart Learning Platform 🚀

A modern, responsive, and highly smooth demo authentication and campus portal application for **EDUMA ("For Future")** built with React, Vite, Tailwind CSS, and Lucide Icons.

![EDUMA Logo](public/eduma-logo.jpg)

---

## ✨ Key Features & Architecture

### 1. 🎓 Admission Number / Student ID Authentication
- **Student Login**: Sign in using **Admission / Roll Number** (e.g. `EDM-2026-8842` / `ADM2026042`).
- **Faculty Login**: Sign in using **Faculty / Employee ID** (e.g. `FAC-EDM-1092`).
- **1-Click Demo Fill**: Instant autofill buttons for both Student and Faculty roles for rapid testing.
- **Account Activation**: Self-registration with auto-generated ID helper and password strength meter.
- **Credential Recovery**: Reset password via Admission Number / Student ID or registered email.

### 2. 🌟 Comprehensive Downside Interface Sections
- **Top Sticky Header**: Glassmorphism navigation bar with quick anchor navigation (`#services`, `#notices`, `#features`, `#helpdesk`).
- **📢 Live Campus Notices (`AnnouncementsTicker`)**: Filterable circulars for Exams, Scholarships, Hackathons, and Academic Circulars with priority badges.
- **🏛️ Integrated Campus Micro-Services (`CampusServicesGrid`)**: 6 interactive service cards:
  - 🎓 Student Academic ERP & Grades
  - 💳 Smart Fee Payment & Instant Tax Receipts
  - 📝 Exam Hall Tickets & Seating Plan
  - 📚 Digital E-Library (IEEE, Springer, 50k+ E-Books)
  - 💼 Career, Internship & Placement Cell
  - 🚌 Campus GPS Bus Tracker & Hostel Management
- **⚡ Technology Bento Grid (`FeatureShowcase`)**:
  - Adaptive AI Learning Companion
  - Smart QR & Biometric Attendance Tracker
  - Ultra-low latency HD Virtual Classrooms
  - CGPA & Career Predictive Analytics
  - Bank-grade 256-Bit SSL Campus Security
- **❓ Searchable Helpdesk & FAQ (`HelpdeskFAQ`)**:
  - Searchable question accordion for common login & ID issues.
  - 24/7 IT Helpdesk contact cards (Toll-Free, Email, Office Hours, Location).
- **🏢 Institutional Trust & Accreditation Footer (`CampusFooter`)**:
  - ISO/IEC 27001 Security, NAAC A++ Accredited, NEP 2020 Aligned, 256-Bit SSL Badges.
  - Mobile App Download triggers (Google Play & Apple App Store).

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

2. **Start the development server**:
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
3. Click **"Deploy"** to receive an instant live URL (`https://eduma.vercel.app`).
