# 🚀 Akhilesh Jha - Professional Portfolio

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

## 📦 Tech Stack

```json
{
  "framework": "Next.js 14",
  "language": "TypeScript",
  "styling": "Tailwind CSS",
  "animations": "Framer Motion",
  "icons": "Lucide React",
  "deployment": "Vercel (recommended)"
}
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Git for version control

### Step 1: Clone or Create Project

```bash
# Create new Next.js project
npx create-next-app@latest akhilesh-portfolio --typescript --tailwind --app

# Navigate to project
cd akhilesh-portfolio
```

### Step 2: Install Dependencies

```bash
npm install framer-motion lottie-react lucide-react clsx tailwind-merge

# Or with yarn
yarn add framer-motion lottie-react lucide-react clsx tailwind-merge
```

### Step 3: Copy All Files

Copy all the provided code files into your project following this structure:

```
akhilesh-portfolio/
├── src/
│   ├── app/                    # Pages (copy all page.tsx files)
│   ├── components/             # All components organized by feature
│   ├── lib/                    # Data and utilities
│   ├── types/                  # TypeScript interfaces
│   └── app/globals.css         # Global styles
├── public/                     # Static assets
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript config
├── next.config.js              # Next.js config
└── package.json                # Dependencies
```

### Step 4: Environment Variables (Optional)

Create `.env.local` for API keys if integrating real AI services:

```env
# OpenAI (for production AI chat)
OPENAI_API_KEY=your_openai_key_here

# Anthropic Claude (alternative)
ANTHROPIC_API_KEY=your_anthropic_key_here

# Email service (for contact form)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

### Step 5: Run Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization Guide

### 1. Personal Information

Edit `src/lib/data/profile.ts`:
```typescript
export const profileData: Profile = {
  name: 'Your Name',
  title: 'Your Title',
  email: 'your.email@example.com',
  // ... update all fields
};
```

### 2. Experience

Edit `src/lib/data/experience.ts` to add/modify work experience.

### 3. Projects

Edit `src/lib/data/projects.ts` to showcase your projects:
```typescript
{
  id: '1',
  title: 'Your Project',
  description: 'Short description',
  technologies: ['React', 'Node.js'],
  featured: true,
  // ...
}
```

### 4. Services

Edit `src/lib/data/services.ts` to define your service offerings.

### 5. Color Scheme

Modify `tailwind.config.ts` to change colors:
```typescript
colors: {
  primary: {
    500: '#YOUR_COLOR',
    // ...
  }
}
```

### 6. Animations

Adjust animation duration and effects in component files using Framer Motion props:
```typescript
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }} // Adjust timing
>
```

## 🤖 AI Chat Integration

The portfolio includes a simple rule-based chatbot. For production AI:

### Option 1: OpenAI Integration

Update `src/app/api/chat/route.ts`:

```typescript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  const { message, history } = await req.json();
  
  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      { role: 'system', content: CONTEXT },
      ...history,
      { role: 'user', content: message }
    ],
    stream: true,
  });
  
  // Handle streaming response
  return new Response(response);
}
```

### Option 2: Anthropic Claude

```typescript
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const response = await anthropic.messages.create({
  model: 'claude-3-sonnet-20240229',
  messages: [{ role: 'user', content: message }],
  system: CONTEXT,
});
```

## 📱 Responsive Design

The portfolio is fully responsive across all devices:
- **Mobile**: < 768px - Stacked layouts, hamburger menu
- **Tablet**: 768px - 1024px - Two-column grids
- **Desktop**: > 1024px - Three-column grids, full navigation

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

Or use the Vercel dashboard:
1. Push code to GitHub
2. Import repository in Vercel
3. Configure environment variables
4. Deploy

### Deploy to Netlify

```bash
# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=.next
```

### Custom Server Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🔍 SEO Optimization

The portfolio includes:

### Meta Tags
```typescript
export const metadata: Metadata = {
  title: 'Your Name - Job Title',
  description: 'Your description',
  keywords: ['keyword1', 'keyword2'],
  // ... OpenGraph, Twitter cards
};
```

### Sitemap Generation

Create `src/app/sitemap.ts`:
```typescript
export default function sitemap() {
  return [
    { url: 'https://yoursite.com', lastModified: new Date() },
    { url: 'https://yoursite.com/about', lastModified: new Date() },
    // ... all pages
  ];
}
```

### Robots.txt

Create `public/robots.txt`:
```
User-agent: *
Allow: /
Sitemap: https://yoursite.com/sitemap.xml
```

## 📊 Analytics Integration

### Google Analytics

Install package:
```bash
npm install @next/third-parties
```

Add to `src/app/layout.tsx`:
```typescript
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  )
}
```

## 🎯 Performance Optimization

### Image Optimization
```typescript
import Image from 'next/image'

<Image
  src="/path/to/image.jpg"
  alt="Description"
  width={800}
  height={600}
  priority={false} // Set true for above-fold images
/>
```

### Code Splitting
```typescript
// Dynamic imports for heavy components
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Skeleton />,
  ssr: false
})
```

## 🐛 Troubleshooting

### Build Errors

**Issue**: TypeScript errors
```bash
# Check for type errors
npm run type-check
```

**Issue**: Module not found
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### Animation Performance

If animations lag:
1. Reduce number of animated elements
2. Use `will-change` CSS property sparingly
3. Optimize Lottie animation file sizes
4. Use `useReducedMotion` hook for accessibility

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📄 License

MIT License - Feel free to use this portfolio template for your own projects.

## 🤝 Contributing

This is a personal portfolio template. Feel free to fork and customize for your own use.

## 📞 Support

For questions or issues:
- Open an issue on GitHub
- Contact: akhilesh@example.com

---

**Built with ❤️ using Next.js 14, TypeScript, and Tailwind CSS**

*Last Updated: December 2024*