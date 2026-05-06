<p align="center">
  <img src="https://raw.githubusercontent.com/your-username/affitrack/main/screenshots/logo_placeholder.png" alt="AffiTrack Logo" width="120">
</p>

<h1 align="center">🚀 AffiTrack</h1>

<p align="center">
  <strong>The high-fidelity affiliate engine for modern e-commerce.</strong><br>
  Real-time attribution. Multi-portal dashboards. Fraud protection.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0.0-indigo" alt="Version">
  <img src="https://img.shields.io/badge/License-MIT-emerald" alt="License">
  <img src="https://img.shields.io/badge/Next.js-15-black" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-Ready-blue" alt="TypeScript">
  <img src="https://img.shields.io/badge/Prisma-ORM-teal" alt="Prisma">
</p>

---

## 📑 Table of Contents
- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Usage](#usage)
- [Screenshots / Demo](#screenshots--demo)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## 📖 About the Project
**AffiTrack** is an enterprise-grade affiliate tracking and attribution platform designed to bridge the gap between **Sellers** (Store Owners) and **Marketers** (Affiliates). In an era of increasing browser privacy restrictions, AffiTrack uses a "Triple-Lock" attribution engine to ensure 99.9% accuracy in sales recording, protecting the revenue of both merchants and their partners.

The platform provides a centralized, transparent hub where products are indexed, links are minted, and every user interaction—from the first click to the final checkout—is recorded with surgical precision.

---

## ✨ Features

- **🛡️ Admin Control**: Global oversight of traffic, users, and fraud intelligence.
- **🏢 Seller Hub**: Product inventory management with flexible commission structures (Flat vs. Percentage).
- **📈 Marketer Portal**: Detailed analytics on Visits, Add-to-Carts (ATC), and converted Purchases.
- **⚙️ Stealth Pixel**: Lightweight JS script with heuristic intent detection for zero-config integration.
- **🚫 Anti-Fraud**: Intelligent conversion velocity monitoring and IP fingerprinting.
- **💎 Premium UI**: Minimalist, high-fidelity dark mode aesthetic built for performance.

---

## 🛠️ Tech Stack

- **Frontend**: [Next.js 15](https://nextjs.org/) (App Router), [Tailwind CSS](https://tailwindcss.com/), [Shadcn UI](https://ui.shadcn.com/)
- **Backend**: [Node.js](https://nodejs.org/), [Express](https://expressjs.com/), [TypeScript](https://www.typescriptlang.org/)
- **Database**: [PostgreSQL](https://www.postgresql.org/), [Prisma ORM](https://www.prisma.io/)
- **State Management**: [React Context API](https://react.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Auth**: [JWT](https://jwt.io/) with HttpOnly Cookies

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- PostgreSQL (or SQLite for local development)
- NPM or PNPM

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/affitrack.git
   cd affitrack
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/affi"
   JWT_SECRET="your-ultra-secure-secret"
   FRONTEND_URL="http://localhost:3000"
   ```

4. **Initialize Database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start Development Server**
   ```bash
   # Starts both frontend and backend in parallel
   npm run dev
   ```

---

## 💡 Usage

### For Sellers
1. Login to the **Seller Dashboard**.
2. Add your products with the website URL and commission rate.
3. Use the **Generate Link** tool to authorize a Marketer to promote your product.

### For Marketers
1. Copy your unique affiliate link from the **Marketer Dashboard**.
2. Share the link on social media or your blog.
3. Monitor live clicks and "Add to Cart" events as they happen.

---

## 📸 Screenshots / Demo

<p align="center">
  <img src="./screenshots/dashboard.png" alt="Dashboard" width="800">
  <br><em>Interactive Marketer Dashboard with funnel analytics.</em>
</p>

<p align="center">
  <img src="./screenshots/inventory.png" alt="Inventory" width="800">
  <br><em>Seller Inventory Management system.</em>
</p>

---

## 🗺️ Roadmap
- [ ] Multi-tenant Seller support
- [ ] Automatic UPI Payout integration
- [ ] Deep-link generator browser extension
- [ ] Advanced Fraud Detection using ML

---

## 🤝 Contributing
Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---

## ✉️ Contact
**Your Name** - [@yourtwitter](https://twitter.com/yourtwitter) - email@example.com

**Project Link**: [https://github.com/your-username/affitrack](https://github.com/your-username/affitrack)
