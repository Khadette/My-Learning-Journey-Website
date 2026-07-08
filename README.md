# My Learning Journey Website

A simple, multi-page personal website built with **Next.js (App Router)** and **TypeScript**, created as part of an assignment to practice the fundamentals of the App Router: pages, shared layouts, nested layouts, global styling, and basic SEO metadata.

The site introduces me — **Isimbi Emelyne** — my learning journey into web development, and my goals.

---

## 🚀 Live Preview

Run locally with `npm run dev` (see Setup Instructions below).

---

## ✨ Features

- **Multi-page site** built with the Next.js App Router: Home, About, Contact, and a Blog section with 3 sub-topics.
- **Reusable Navbar** that appears on every page, with an active-link indicator and a responsive mobile menu.
- **Shared Footer** included via the root layout.
- **Root layout** that applies a global Google Font, global color palette, the Navbar, and the Footer to every page automatically.
- **Nested layout** for the `/blog/*` section that adds a Blog Header, Blog Navigation (mobile), and Blog Sidebar — without affecting the rest of the site.
- **Unique SEO metadata** (title + description) on every single page.
- **Fully responsive design** for mobile, tablet, and desktop using Tailwind CSS breakpoints.

---

## 🛠️ Technologies Used

- [Next.js 16](https://nextjs.org/) — App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) — Google Font: **Poppins**

**Global color palette:**
| Role | Color | Hex |
|------|-------|-----|
| Primary | Indigo | `#4F46E5` |
| Secondary | Amber | `#F59E0B` |

---

## 📂 Folder Structure

```
my-learning-journey/
├── app/
│   ├── layout.tsx            # Root layout: font, colors, Navbar, Footer (applies to ALL pages)
│   ├── page.tsx               # "/"        Home page
│   ├── globals.css            # Global styles, font variable, color theme
│   ├── about/
│   │   └── page.tsx           # "/about"   About page
│   ├── contact/
│   │   └── page.tsx           # "/contact" Contact page
│   └── blog/
│       ├── layout.tsx         # Nested layout: Blog Header, Blog Nav, Blog Sidebar
│       ├── page.tsx           # "/blog"          Blog landing page
│       ├── frontend/
│       │   └── page.tsx       # "/blog/frontend" Frontend blog post
│       ├── backend/
│       │   └── page.tsx       # "/blog/backend"  Backend blog post
│       └── mobile/
│           └── page.tsx       # "/blog/mobile"   Mobile dev blog post
│
├── components/
│   ├── Navbar.tsx              # Global navigation bar (used in root layout)
│   ├── Footer.tsx              # Global footer (used in root layout)
│   └── blog/
│       ├── BlogHeader.tsx      # Header used only inside the blog layout
│       ├── BlogNav.tsx         # Mobile tab navigation used only inside the blog layout
│       └── BlogSidebar.tsx     # Sidebar used only inside the blog layout
│
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── postcss.config.mjs
└── README.md
```

### How the layouts nest

```
Root Layout (app/layout.tsx)
│   ├── Navbar
│   ├── Footer
│   ├── Global Font (Poppins)
│   └── Global Colors (primary / secondary)
│
├── / , /about , /contact        → rendered directly inside Root Layout
│
└── /blog/*                      → rendered inside Root Layout, wrapped AGAIN by:
    Blog Layout (app/blog/layout.tsx)
    ├── Blog Header
    ├── Blog Navigation (mobile)
    ├── Blog Sidebar
    └── /blog, /blog/frontend, /blog/backend, /blog/mobile
```

This demonstrates how the Next.js App Router lets a nested layout automatically wrap every route inside its folder, while still inheriting everything from the root layout above it.

---

## 🔍 SEO / Metadata

Every page exports its own `metadata` object (title + description), which Next.js automatically injects into the page `<head>`:

| Route | Title | 
|-------|-------|
| `/` | Home |
| `/about` | About |
| `/contact` | Contact |
| `/blog` | Blog |
| `/blog/frontend` | Frontend Blog |
| `/blog/backend` | Backend Blog |
| `/blog/mobile` | Mobile Development Blog |

The root layout defines a fallback title template (`%s | My Learning Journey`), so any page's title is automatically combined with the site name.

---

## ⚙️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd my-learning-journey
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open the app**

   Visit [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for production (optional)**
   ```bash
   npm run build
   npm run start
   ```

---

## 📱 Responsive Design

The Navbar collapses into a mobile menu below the `md` breakpoint, the Blog layout switches from a sidebar (desktop/tablet) to horizontal scrollable tabs (mobile), and all page content uses responsive Tailwind utilities (`sm:`, `md:`, `lg:`) so the site looks good on phones, tablets, and desktop screens.

---

## 👩🏽‍💻 About This Project

This project was built as a learning assignment to practice:
- Initializing a Next.js project with TypeScript
- Configuring Tailwind CSS
- Understanding the App Router folder structure
- Creating multiple pages and routes
- Using global and nested layouts
- Applying consistent global fonts and colors
- Adding per-page SEO metadata
- Organizing a project professionally

**Author:** Isimbi Emelyne
