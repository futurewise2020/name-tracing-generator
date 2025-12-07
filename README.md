# NameTrack Pro

**NameTrack Pro** is a SaaS-ready Name Tracing Worksheet Generator designed for parents and teachers. It allows users to create high-quality, printable handwriting practice worksheets with customizable layouts, fonts, and difficulty levels.

## 🚀 Features

- **WYSIWYG Preview:** Real-time SVG-based preview for 100% accurate print results.
- **Professional Export:** Generates vector-quality PDFs using `svg2pdf.js` (no layout shifts).
- **Customizable Layouts:**
  - **Fonts:** Print (KG Primary Dots) & Cursive (Learning Curve).
  - **Grid Systems:** Standard Zaner-Bloser (Blue/Red lines) or Clean styles.
  - **Paper Sizes:** US Letter & A4 support.
- **SaaS Features:**
  - Free vs. Pro tiers.
  - Gumroad License Verification.
  - Teacher tools (Classroom roster management).

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **PDF Generation:** jsPDF + svg2pdf.js
- **State Management:** React Hooks + LocalStorage
- **Deployment:** Vercel

## 📦 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Visit [http://localhost:3000](http://localhost:3000) to see the app.

## 🔑 Environment Variables

To enable Pro features and license verification, configure the following in `.env.local` (or Vercel Environment Variables):

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
GUMROAD_ID_TEACHER=your_product_id
GUMROAD_ACCESS_TOKEN=your_access_token
```

## 📄 License

All rights reserved.
