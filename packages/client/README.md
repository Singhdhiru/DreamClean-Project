# 🎨 Frontend - Heir-Maids Client

<div align="center">
  <img src="https://img.shields.io/badge/React-19.1.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React">
  <img src="https://img.shields.io/badge/Vite-7.1.2-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/TailwindCSS-4.1.12-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="TailwindCSS">
  <img src="https://img.shields.io/badge/React%20Router-7.8.2-CA4245?style=for-the-badge&logo=react-router&logoColor=white" alt="React Router">
</div>

<div align="center">
  <h3>✨ Modern React Frontend for Maid Service Platform</h3>
  <p>Beautiful, responsive, and feature-rich user interface built with React 19 and modern web technologies</p>
</div>

---

## 🚀 Features

### 🎨 **User Interface**

- 🌙 **Dark/Light Mode** - Seamless theme switching with user preference persistence
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- ✨ **Modern UI Components** - Built with Radix UI and custom component library
- 🎨 **Smooth Animations** - Engaging micro-interactions and transitions
- 🎯 **Accessibility First** - WCAG compliant with keyboard navigation support

### 🔄 **User Experience**

- 📅 **Interactive Booking Flow** - Multi-step booking process with validation
- 🔍 **Smart Service Selection** - Intuitive service browsing and filtering
- 📍 **Location-Based Services** - Automatic location detection and area coverage
- 💬 **Real-time Feedback** - Instant form validation and user feedback
- 🔒 **Secure Forms** - Client-side validation with proper error handling

### 🛠 **Technical Features**

- ⚡ **Vite Build System** - Lightning-fast development and optimized builds
- 🔄 **Hot Module Replacement** - Instant development feedback
- 📋 **Environment Configuration** - Flexible configuration management
- 🗺 **Proxy Integration** - Seamless API communication with backend
- 🔧 **ESLint & Prettier** - Code quality and formatting automation

---

## 📁 Project Structure

```
🎨 client/
├── 📂 public/
│   ├── 🖼 vite.svg              # Vite logo
│   └── 🏠 favicon.ico           # App favicon
│
├── 📂 src/
│   ├── 📂 components/           # React Components
│   │   ├── 🏠 HeroSection.jsx    # Landing page hero
│   │   ├── 📋 BookNowModal.jsx   # Booking interface
│   │   ├── 📝 RegisterMaid.jsx   # Maid registration
│   │   ├── 🛍 Services.jsx       # Service catalog
│   │   ├── 📞 ContactUs.jsx     # Contact information
│   │   ├── 🤔 FAQ.jsx            # Frequently asked questions
│   │   ├── 🧑 AboutUs.jsx        # Company information
│   │   ├── 📱 Navbar.jsx         # Navigation header
│   │   └── 🗄 Footer.jsx         # Site footer
│   │
│   ├── 📂 config/               # Configuration
│   │   ├── ⚙️ env.js              # Environment config
│   │   └── 📍 location.js        # Location data
│   │
│   ├── 📂 data/                 # Static Data
│   │   └── 🛍 servicesData.js    # Service information
│   │
│   ├── 📂 hooks/                # Custom Hooks
│   │   └── 🌙 use-theme.js       # Theme management
│   │
│   ├── 📂 lib/                  # Utilities
│   │   └── 🛠 utils.js           # Helper functions
│   │
│   ├── 📂 ui/                   # UI Components
│   │   ├── 🔘 button.jsx         # Button component
│   │   └── 📋 card.jsx           # Card component
│   │
│   ├── 🎨 App.jsx               # Main App component
│   ├── 🎨 App.css               # Global styles
│   └── 🚀 main.jsx              # App entry point
│
├── 📄 package.json              # Dependencies
├── 📄 vite.config.js            # Vite configuration
├── 📄 tailwind.config.js        # Tailwind configuration
├── 📄 components.json           # shadcn/ui config
├── 📄 eslint.config.js          # ESLint configuration
├── 📄 jsconfig.json             # JavaScript config
├── 📄 validate-env.js           # Environment validation
└── 📄 ENV_CONFIGURATION.md      # Environment setup guide
```

---

## 🚀 Getting Started

### Prerequisites

- **Bun** (latest version) or **Node.js** 18+
- **React** 19.1.1+
- **Modern Browser** with ES6+ support

### Quick Setup

1. **Navigate to client directory**

   ```bash
   cd packages/client
   ```

2. **Install dependencies**

   ```bash
   bun install
   # or
   npm install
   ```

3. **Set up environment variables**

   ```bash
   # Copy environment template
   cp .env.example .env

   # Edit environment variables
   nano .env
   ```

4. **Start development server**

   ```bash
   bun run dev
   # or
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5173
   ```

---

## 🛠 Available Scripts

| Script          | Command                | Description                        |
| --------------- | ---------------------- | ---------------------------------- |
| **Development** | `bun run dev`          | Start Vite dev server with HMR     |
| **Build**       | `bun run build`        | Build for production               |
| **Preview**     | `bun run preview`      | Preview production build           |
| **Lint**        | `bun run lint`         | Run ESLint for code quality        |
| **Validate**    | `node validate-env.js` | Validate environment configuration |

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the client directory:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000

# Company Information
VITE_COMPANY_NAME=Dream Cleaners
VITE_COMPANY_TAGLINE=Professional Maid Agency
VITE_COMPANY_LOCATION=Mumbai
VITE_COMPANY_DESCRIPTION=Experience premium housekeeping services

# Contact Information
VITE_CONTACT_PHONE_PRIMARY=+91 88791 84339
VITE_CONTACT_PHONE_SECONDARY=+91 98676 27730
VITE_CONTACT_EMAIL_INFO=trilokzha456@gmail.com
VITE_CONTACT_EMAIL_SUPPORT=support@dreamcleaners.com

# Service Configuration
VITE_AVAILABLE_SERVICES="Full-Time Maid,Part-Time Maid,Cook,Babysitter,Elderly Care"
VITE_SERVICE_LOCALITIES="Andheri,Bandra,Santa Cruz,Juhu,Khar,Malad,Borivali,Kandivali"
VITE_SERVICE_TIMINGS=8,10,12

# Pricing Configuration (8 hours)
VITE_PRICING_8_HOURS=8000,10000,12000,15000
VITE_PRICING_10_HOURS=12000,15000,18000,20000
VITE_PRICING_12_HOURS=15000,18000,22000,25000

# UI Configuration
VITE_BUTTON_BOOK_NOW="Book Now"
VITE_BUTTON_REGISTER_MAID="Register as Maid"
VITE_NAV_HOME="Home"
VITE_NAV_SERVICES="Services"
VITE_NAV_ABOUT="About Us"

# Feature Toggles
VITE_ENABLE_BOOKING=true
VITE_ENABLE_REGISTRATION=true
VITE_ENABLE_DARK_MODE=true
VITE_DEFAULT_THEME=light
```

### Vite Configuration

The Vite configuration includes:

- **React Plugin** for JSX transformation
- **Proxy Setup** for API calls to backend
- **Build Optimization** for production

```javascript
// vite.config.js
export default {
   plugins: [react()],
   server: {
      proxy: {
         '/api': 'http://localhost:3000',
         '/test': 'http://localhost:3000',
      },
   },
}
```

---

## 🎨 Styling & Design System

### TailwindCSS Setup

- **TailwindCSS 4.1.12** for utility-first styling
- **Custom Design Tokens** for consistent theming
- **Dark Mode Support** with class-based strategy
- **Responsive Design** with mobile-first approach

### Component Library

- **Radix UI** for accessible primitives
- **Lucide React** for consistent iconography
- **Custom UI Components** built with composition pattern
- **Class Variance Authority** for component variants

### Color Palette

```css
/* Primary Colors */
--primary-blue: #2563eb --primary-purple: #9333ea --primary-green: #059669
   /* Neutral Colors */ --gray-50: #f9fafb --gray-900: #111827
   /* Gradient Combinations */
   --gradient-primary: linear-gradient(to right, #2563eb, #9333ea)
   --gradient-success: linear-gradient(to right, #059669, #10b981);
```

---

## 📱 Components Overview

### Core Components

| Component        | Purpose           | Features                                 |
| ---------------- | ----------------- | ---------------------------------------- |
| **HeroSection**  | Landing page hero | Animated gradients, CTA buttons, stats   |
| **BookNowModal** | Booking interface | Multi-step form, validation, pricing     |
| **Services**     | Service catalog   | Interactive cards, detailed descriptions |
| **RegisterMaid** | Maid registration | Form validation, file uploads            |
| **Navbar**       | Site navigation   | Responsive menu, theme toggle            |
| **Footer**       | Site footer       | Contact info, social links               |

### UI Components

| Component  | Description       | Props                         |
| ---------- | ----------------- | ----------------------------- |
| **Button** | Reusable button   | `variant`, `size`, `disabled` |
| **Card**   | Content container | `className`, `children`       |
| **Modal**  | Overlay container | `isOpen`, `onClose`           |

---

## 🔄 State Management

### Local State

- **React useState** for component-level state
- **Custom Hooks** for reusable state logic
- **Context API** for theme management

### Form Handling

- **Controlled Components** for form inputs
- **Real-time Validation** with instant feedback
- **Error Handling** with user-friendly messages

---

## 🚀 Performance Optimization

### Build Optimization

- **Code Splitting** with dynamic imports
- **Tree Shaking** for unused code elimination
- **Asset Optimization** with Vite's built-in tools
- **Bundle Analysis** for size monitoring

### Runtime Performance

- **React.memo** for component memoization
- **useMemo & useCallback** for expensive operations
- **Lazy Loading** for images and components
- **Optimized Re-renders** with proper dependency arrays

---

## 🔍 Testing

### Testing Strategy

```bash
# Run environment validation
node validate-env.js

# Check for build issues
bun run build

# Preview production build
bun run preview

# Lint code quality
bun run lint
```

### Manual Testing Checklist

- [ ] All forms validate correctly
- [ ] Responsive design works on all devices
- [ ] Dark/light mode toggle functions
- [ ] API integration works properly
- [ ] Error states display correctly
- [ ] Loading states provide feedback

---

## 💡 Best Practices

### Code Quality

- **ESLint** for code quality enforcement
- **Prettier** for consistent formatting
- **Component Composition** over inheritance
- **Custom Hooks** for reusable logic

### Performance

- **Minimize Bundle Size** with tree shaking
- **Optimize Images** with proper formats
- **Use Semantic HTML** for accessibility
- **Implement Loading States** for better UX

### Accessibility

- **ARIA Labels** for screen readers
- **Keyboard Navigation** support
- **Color Contrast** compliance
- **Focus Management** for modals

---

## 🛠 Troubleshooting

### Common Issues

**Build Errors:**

```bash
# Clear cache and reinstall
rm -rf node_modules bun.lock
bun install
```

**Environment Variables Not Working:**

```bash
# Ensure variables start with VITE_
# Restart dev server after changes
bun run dev
```

**Proxy Issues:**

- Check backend server is running on port 3000
- Verify proxy configuration in `vite.config.js`

---

## 📚 Documentation

- **Environment Setup**: `ENV_CONFIGURATION.md`
- **Component API**: Check individual component files
- **Styling Guide**: `tailwind.config.js`
- **Build Configuration**: `vite.config.js`

---

## 🚀 Deployment

### Production Build

```bash
# Create optimized build
bun run build

# Preview build locally
bun run preview

# Deploy dist/ folder to your hosting service
```

### Environment Setup

- Set all `VITE_*` environment variables
- Configure proper API base URL
- Enable production optimizations

---

<div align="center">
  <p>Built with ❤️ using React 19 and modern web technologies</p>
  <p>✨ Designed for scalability, performance, and user experience</p>
</div>
