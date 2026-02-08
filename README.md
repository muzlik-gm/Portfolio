# ✨ My Personal Portfolio

Hey there! Welcome to my portfolio's codebase. This is where I showcase my journey as a developer, the projects I've built, and the things I'm passionate about.

## 🎨 What's This About?

This is my personal portfolio website built with modern web technologies. It's designed to be sleek, fast, and actually enjoyable to browse through. No boring templates here – everything is crafted with care and attention to detail!

## 🚀 Built With

- **Next.js 16.1.6** - Because React is awesome, and Next.js makes it even better
- **React 19.2.4** - Latest React with improved performance
- **TypeScript** - Keeping my code clean and catching bugs before they happen
- **Tailwind CSS 4** - Making styling actually fun (yes, really!)
- **Framer Motion 12** - Adding those smooth animations that make everything feel alive
- **Anime.js** - Advanced animation library for complex effects
- **GSAP 3** - Professional-grade animation toolkit
- **Lenis** - Buttery-smooth scroll effects
- **Lucide Icons** - Beautiful, consistent icons throughout
- **MongoDB & Mongoose** - Database for blog and content management
- **Redis** - Caching for optimal performance

## 🎯 Features

- **Responsive Design** - Looks great on everything from phones to ultrawide monitors
- **Performance Optimized** - Lightning-fast loading with React Compiler and optimized animations
- **Blog Section** - Where I share my thoughts and learnings
- **Project Showcase** - All my work in one place
- **Admin Panel** - Full-featured dashboard for managing content
- **Real-time Analytics** - Track visitor engagement and performance metrics
- **Smooth Animations** - Carefully optimized for performance without sacrificing beauty
- **SEO Optimized** - Structured data, sitemaps, and meta tags for better discoverability
- **Accessibility First** - WCAG compliant with reduced motion support
- **Email System** - Complete password reset and notification system with anti-spam measures
- **Secure Authentication** - JWT-based auth with password reset, account locking, and email notifications

## ⚡ Performance Optimizations

Recent performance improvements include:

- ✅ Removed heavy 3D Spline scenes for faster initial load
- ✅ Simplified card animations (removed magnet effects)
- ✅ Disabled cursor trail for better frame rates
- ✅ Optimized morphing shapes and background effects
- ✅ CSS-based transitions instead of JavaScript animations where possible
- ✅ Reduced motion support for accessibility
- ✅ React Compiler enabled for automatic optimizations
- ✅ Package import optimization for smaller bundle sizes

## 🛠️ Getting Started

Want to run this locally? Here's how:

```bash
# First, grab all the dependencies
npm install

# Set up your environment variables (see below)
cp .env.example .env.local

# Then fire up the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and you're good to go!

### Build for Production

```bash
# Create an optimized production build
npm run build

# Start the production server
npm start
```

## 📁 Project Structure

```
src/
├── app/              # Next.js app directory (pages & API routes)
│   ├── admin/        # Admin dashboard pages
│   ├── api/          # API endpoints
│   ├── blog/         # Blog pages
│   └── ...
├── components/       # Reusable UI components
│   ├── effects/      # Animation and visual effects
│   ├── forms/        # Form components
│   ├── layout/       # Layout components
│   ├── sections/     # Page sections
│   └── ui/           # Base UI components
├── data/            # Content and data files
├── hooks/           # Custom React hooks
├── lib/             # Utility functions and configs
│   ├── models/      # MongoDB models
│   └── websocket/   # WebSocket server
└── styles/          # Global styles and themes
```

## � Admin Panel

There's a built-in admin panel for managing content:

- **URL:** `/admin/login`
- **Features:** 
  - Blog post management (create, edit, delete)
  - Project management
  - Message inbox
  - Real-time analytics dashboard
  - User management
  - Settings configuration

(Don't worry, it's password protected with JWT authentication!)

## 🌐 Deployment

This site is deployed on Vercel:

```bash
# Deploy to production
vercel --prod
```

Or just push to the main branch and Vercel will automatically deploy!

### Environment Variables for Deployment

Make sure to set these in your Vercel dashboard:

- `MONGODB_URI`
- `JWT_SECRET`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `REDIS_URL` (optional, for caching)

## 🎨 Customization

Feel free to fork this and make it your own! Here's what you might want to change:

1. **Colors** - Check out `src/app/globals.css` and `src/lib/theme.ts` for the color palette
2. **Content** - Update the data files in `src/data/`
3. **Images** - Drop your own images in the `public/` folder
4. **Fonts** - Swap them out in `src/app/layout.tsx`
5. **Animations** - Adjust animation settings in `src/lib/animations.ts`

## 📝 Environment Variables

Create a `.env.local` file with these variables:

```env
# Database
MONGODB_URI=your-mongodb-connection-string

# Authentication
JWT_SECRET=your-super-secret-jwt-key
ADMIN_USERNAME=your-username
ADMIN_PASSWORD=your-secure-password

# Email Configuration (for password reset and notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM_NAME=Your App Name
SMTP_FROM_EMAIL=your-email@gmail.com

# Redis (optional, for caching)
REDIS_URL=your-redis-url

# Next.js
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=another-secret-key
```

## 📧 Email System

The portfolio includes a complete email system for password reset and notifications:

### Features
- **Password Reset Flow** - Secure token-based password reset with secret-key protection
- **Email Templates** - Professional HTML emails with plain text alternatives
- **Anti-Spam Measures** - Proper headers, SPF/DKIM/DMARC support
- **Private Admin Architecture** - Secret-key required for password recovery

### Quick Setup

1. **Choose an email provider** (Gmail, SendGrid, AWS SES, Mailgun)
2. **Configure environment variables** in `.env.local`
3. **Set password reset secret** for recovery access
4. **Test your configuration**:
   ```bash
   npx tsx scripts/test-email.ts your-email@example.com
   ```

### Documentation
- **Admin Setup**: See [ADMIN_SETUP_GUIDE.md](./ADMIN_SETUP_GUIDE.md) for admin panel setup
- **Private Architecture**: See [PRIVATE_ADMIN_ARCHITECTURE.md](./PRIVATE_ADMIN_ARCHITECTURE.md) for security details
- **Email Setup**: See [EMAIL_SETUP.md](./EMAIL_SETUP.md) for detailed email configuration
- **Implementation**: See [PASSWORD_RESET_IMPLEMENTATION.md](./PASSWORD_RESET_IMPLEMENTATION.md) for technical details

### API Endpoints
- `POST /api/auth/forgot-password` - Request password reset (requires secret key)
- `POST /api/auth/reset-password` - Reset password with token
- `GET /api/admin/test-email` - Check email configuration
- `POST /api/admin/test-email` - Send test email

### Frontend Pages
- `/admin/recovery?key=SECRET` - Password recovery (requires secret key)
- `/admin/reset-password?token=xxx` - Reset password form
- `/admin/login` - Admin login (private access only)

### Important: Private Admin Panel

This is a **private admin panel** for a personal portfolio. Password recovery requires a secret key:

```env
PASSWORD_RESET_SECRET=your-secret-key
```

Access recovery page:
```
https://yourdomain.com/admin/recovery?key=your-secret-key
```

**Save this URL securely!** It's your only way to recover access if you forget your password.

## 🧪 Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run specific test suites
npx playwright test tests/accessibility.spec.ts
npx playwright test tests/performance.spec.ts
npx playwright test tests/seo.spec.ts
```

## 📊 Analytics & Monitoring

The portfolio includes built-in analytics:

- Page views and visitor tracking
- Performance metrics (Web Vitals)
- User engagement analytics
- Real-time activity monitoring

Access the analytics dashboard at `/admin/analytics`

## 🤝 Contributing

Found a bug? Have a suggestion? Feel free to open an issue or submit a pull request. I'm always open to making this better!

## 📄 License

This project is open source and available under the MIT License. Feel free to use it as inspiration for your own portfolio!

## 🔧 Tech Stack Details

### Frontend
- Next.js 16 with App Router
- React 19 with Server Components
- TypeScript for type safety
- Tailwind CSS 4 for styling
- Framer Motion, GSAP, and Anime.js for animations

### Backend
- Next.js API Routes
- MongoDB with Mongoose ODM
- Redis for caching
- JWT authentication
- WebSocket server for real-time features

### DevOps
- Vercel for hosting
- GitHub Actions for CI/CD
- Playwright for E2E testing
- ESLint for code quality

## 💬 Let's Connect

- **Portfolio:** [Live Site](https://muzlik.vercel.app)
- **GitHub:** [@muzlik-gm](https://github.com/muzlik-gm)
- **Email:** muzlikgamer@gmail.com

---

Built with ☕ and lots of late nights by Hamza

*P.S. - If you're reading this, you're awesome! 🎉*

## 📝 Recent Updates

### v2.0.0 - Performance Optimization (February 2026)
- ⚡ Updated to React 19.2.4 and Next.js 16.1.6
- 🎨 Removed heavy 3D animations for better performance
- 🚀 Simplified card interactions (removed magnet effects)
- ✨ Optimized all animation libraries
- 📦 Updated all dependencies to latest versions
- 🔧 Fixed build issues and improved stability

### v1.0.0 - Initial Release
- 🎉 Full portfolio website with blog and projects
- 🔐 Admin panel for content management
- 📊 Analytics dashboard
- 🎨 Beautiful animations and effects
