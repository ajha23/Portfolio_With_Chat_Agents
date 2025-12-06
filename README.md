# 🚀 Akhilesh Jha - Professional Portfolio
[![Netlify Status](https://api.netlify.com/api/v1/badges/ad0bade6-5896-4cd4-984c-60423a4b8437/deploy-status)](https://app.netlify.com/projects/akhileshjha445/deploys)

A stunning, production-grade portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Features AI-powered chat assistant, glassmorphism UI, and enterprise-level architecture.

## ✨ Features

### Design & UI
- **Modern Glassmorphism**: Frosted glass effects with backdrop blur
- **Smooth Animations**: Framer Motion for fluid page transitions and micro-interactions
- **Responsive Design**: Mobile-first approach with seamless responsive layouts
- **Dark Mode Optimized**: Premium dark theme with gradient accents
- **Accessibility**: WCAG compliant with semantic HTML

### Technical Features
- **Next.js 14**: Latest App Router with React Server Components
- **TypeScript**: Full type safety across the application
- **AI Chat Assistant**: Intelligent chatbot answering questions about experience and services
- **SEO Optimized**: Complete meta tags, Open Graph, and structured data
- **Performance**: Optimized images, lazy loading, and code splitting

### Pages
1. **Home** - Hero section with animated Lottie, featured projects, and services
2. **About** - Journey, skills matrix, and professional stats
3. **Experience** - Detailed work history with achievements
4. **Projects** - Filterable portfolio with case studies
5. **Services** - Service offerings with pricing and features
6. **Blog** - Article grid with categories and read times
7. **Contact** - Contact form with social links

## 📦 Project Structure

```
akhilesh-portfolio/
│
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx               # Root layout with navbar/footer
│   │   ├── page.tsx                 # Home page
│   │   ├── about/page.tsx           # About page
│   │   ├── experience/page.tsx      # Experience page
│   │   ├── projects/page.tsx        # Projects page
│   │   ├── services/page.tsx        # Services page
│   │   ├── blog/page.tsx            # Blog page
│   │   ├── contact/page.tsx         # Contact page
│   │   ├── api/chat/route.ts        # AI chat API
│   │   ├── globals.css              # Global styles
│   │   ├── sitemap.ts               # SEO sitemap
│   │   ├── robots.ts                # SEO robots
│   │   └── manifest.ts              # PWA manifest
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx           # Navigation bar
│   │   │   ├── Footer.tsx           # Footer component
│   │   │   └── Container.tsx        # Container wrapper
│   │   ├── home/
│   │   │   └── Hero.tsx             # Hero section
│   │   ├── about/
│   │   │   ├── Journey.tsx          # Journey timeline
│   │   │   └── SkillsSection.tsx    # Skills display
│   │   ├── experience/
│   │   │   └── ExperienceCard.tsx   # Experience card
│   │   ├── projects/
│   │   │   └── ProjectCard.tsx       # Project card
│   │   ├── services/
│   │   │   └── ServiceCard.tsx       # Service card
│   │   ├── blog/
│   │   │   └── BlogCard.tsx          # Blog card
│   │   ├── contact/
│   │   │   └── ContactForm.tsx       # Contact form
│   │   ├── ai-chat/
│   │   │   ├── ChatWidget.tsx        # Chat bubble
│   │   │   ├── ChatWindow.tsx        # Chat interface
│   │   │   └── ChatMessage.tsx       # Message component
│   │   ├── ui/
│   │   │   ├── Button.tsx            # Button component
│   │   │   ├── Card.tsx              # Card component
│   │   │   ├── Badge.tsx             # Badge component
│   │   │   ├── Section.tsx           # Section wrapper
│   │   │   ├── Skeleton.tsx          # Loading skeleton
│   │   │   ├── Toast.tsx             # Toast notifications
│   │   │   ├── ScrollProgress.tsx    # Scroll indicator
│   │   │   └── BackToTop.tsx         # Back to top button
│   │   └── animations/
│   │       └── LottieAnimation.tsx   # Lottie wrapper
│   │
│   ├── lib/
│   │   ├── data/
│   │   │   ├── profile.ts            # Personal data
│   │   │   ├── experience.ts         # Work history
│   │   │   ├── projects.ts           # Project showcase
│   │   │   └── services.ts           # Service offerings
│   │   ├── utils.ts                  # Utility functions
│   │   └── seo.ts                    # SEO schemas
│   │
│   ├── types/
│   │   └── index.ts                  # TypeScript types
│   │
│   └── hooks/
│       ├── useMediaQuery.ts          # Media query hook
│       └── useScrollDirection.ts    # Scroll detection
│
├── public/                           # Static assets
│   ├── robots.txt
│   └── images/
│
├── tailwind.config.ts                # Tailwind config
├── tsconfig.json                     # TypeScript config
├── next.config.js                    # Next.js config
├── postcss.config.js                 # PostCSS config
├── .eslintrc.json                    # ESLint config
├── .gitignore                        # Git ignore
├── .env.example                       # Environment template
├── vercel.json                        # Vercel config
├── netlify.toml                       # Netlify config
├── package.json                       # Dependencies
└── README.md                          # Documentation
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Update Profile
Edit `src/lib/data/profile.ts` to update personal information.

### Update Experience
Edit `src/lib/data/experience.ts` to add/modify work experience.

### Update Projects
Edit `src/lib/data/projects.ts` to showcase your work.

### Update Services
Edit `src/lib/data/services.ts` to define your service offerings.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm i -g vercel
vercel login
vercel --prod
```

Or use the Vercel dashboard:
1. Push code to GitHub
2. Import repository in Vercel
3. Configure environment variables
4. Deploy

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Built with ❤️ using Next.js 14, TypeScript, and Tailwind CSS**

*Last Updated: December 2024*

