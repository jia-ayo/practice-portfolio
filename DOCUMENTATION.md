# Joshua Ilori's Futuristic Portfolio - Complete Documentation

## 🚀 Quick Start (2 minutes)

```bash
cd /workspaces/practice-portfolio
npm run dev
# Visit http://localhost:3000
```

## 📱 Pages

- **Home** (/) - Particle background hero
- **About** (/about) - Biography & education
- **Experience** (/experience) - 8 work positions
- **Skills** (/skills) - 6 skill categories
- **Contact** (/contact) - Contact form & social

## 🎨 Design

- **Theme**: Cyan (#06b6d4) + Blue (#0ea5e9) on dark background
- **Effects**: Glass morphism, particle animation, gradient text
- **Responsive**: Mobile, tablet, desktop optimized

## 📝 Update Content

Edit `/data/portfolio.js` to update:

- Personal info, email, social links
- Work experiences (8 entries)
- Skills (6 categories)
- Education

## 🎬 Customize

**Change Colors**: Edit `/tailwind.config.js`

- Cyan colors: `#06b6d4` → your color
- Blue colors: `#0ea5e9` → your color

**Speed/Slow Animations**: Edit `/components/animations.js`

- `transition={{ duration: 0.6 }}` → change 0.6 value
- Slower: 1.0, Faster: 0.3

**Add Photos**: Place images in `/public/` folder

- Image: `/public/jiaImg.png` (Joshua's profile pic)

## 🔧 Tech Stack

- Next.js 14, React 18, Tailwind CSS, Framer Motion, React Icons

## 🚀 Deploy

```bash
npm install -g vercel
vercel
```

## 📁 File Structure

```
pages/
  ├── _app.js (wrapper)
  ├── index.js (home)
  ├── about.js (bio)
  ├── experience.js (timeline)
  ├── skills.js (expertise)
  └── contact.js (form)

components/
  ├── Navigation.js (navbar)
  ├── Footer.js (footer)
  └── animations.js (animation utilities)

data/
  └── portfolio.js (all content)

styles/
  ├── globals.css (design system)
  └── Home.module.css
```

## ⚡ Common Commands

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm start        # Run production
npm run lint     # Check errors
```

## 🆘 Troubleshooting

| Issue                | Fix                                   |
| -------------------- | ------------------------------------- |
| Page not updating    | Refresh browser or restart dev server |
| Styles not changing  | `rm -rf .next` then `npm run dev`     |
| Missing dependencies | Run `npm install`                     |

## ✨ Features

✅ 5 Pages with smooth animations
✅ Particle background on home
✅ Glass morphism design
✅ Responsive across devices
✅ Easy content updates
✅ Production-ready
✅ Centralized data management

## 📊 Status: Complete & Ready to Deploy ✨
