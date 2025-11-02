# 🎓 AmiCall - AUMP Faculty Attendance App Landing Page

A modern, premium landing page for **AmiCall**, the offline-first attendance application designed exclusively for AUMP (Amity University) faculty members. Built with cutting-edge web technologies featuring stunning WebGL animations and glass morphism design.

## ✨ Features

- 🌊 **Dynamic WebGL Background** - Three.js powered animated shader with chromatic aberration effects
- 🎨 **Modern Glass Morphism UI** - Frosted glass effects with backdrop blur
- 🎯 **Brand Identity** - Custom gradient design using AUMP brand colors (#01458e blue, #fabc21 gold)
- 📱 **Fully Responsive** - Optimized for all devices from mobile to desktop
- 🚀 **Performance Optimized** - Next.js 14 with App Router, static generation, and image optimization
- ♿ **Accessible** - ARIA labels, semantic HTML, and keyboard navigation support
- 🎭 **Interactive Animations** - Smooth hover effects and gradient button animations
- 🔒 **Type Safe** - Built with TypeScript for robust code quality

## 🎯 Key Highlights

- **Offline First** - Works without internet connection
- **Secure & Private** - Faculty data protection guaranteed  
- **Cross Platform** - Available on iOS and Android

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/A2105s/Ami_Call_Page.git
cd Ami_Call_Page
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 🛠️ Tech Stack

### Core Framework
- **Next.js 14.2** - React framework with App Router
- **React 18.3** - UI library
- **TypeScript 5.6** - Type safety

### Styling & UI
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Three.js 0.170** - WebGL 3D graphics
- **Lucide React** - Beautiful icon set
- **Radix UI** - Accessible component primitives

### Developer Experience
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Class Variance Authority** - Component variants
- **Tailwind Merge** - Conflict-free className merging

## 📁 Project Structure

```
Ami_Call_Page/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles and Tailwind directives
├── components/
│   └── ui/
│       ├── web-gl-shader.tsx        # Three.js WebGL shader component
│       └── liquid-glass-button.tsx  # Animated glass button components
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
├── public/
│   └── amity_logo.png      # Amity University logo
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── next.config.js         # Next.js configuration
```

## 🎨 Design Features

### WebGL Shader
- Animated chromatic aberration effect
- Responsive canvas that adapts to screen size
- Proper resource cleanup to prevent memory leaks
- Graceful fallback if WebGL is unavailable

### Glass Morphism
- Frosted glass cards with backdrop blur
- Gradient overlays for depth
- Semi-transparent borders and backgrounds
- Smooth hover transitions

### Brand Colors
- **Primary Blue**: #01458e
- **Golden Yellow**: #fabc21
- Gradient transitions between brand colors
- White text for optimal contrast

## 🔧 Configuration

### Path Aliases
The project uses TypeScript path aliases for cleaner imports:
```typescript
import { Component } from '@/components/ui/component'
```

### Fonts
- **Inter** - Primary font (weights: 400-900)
- Loaded via Next.js Font optimization

### Metadata & SEO
- Custom favicon using Amity logo
- Optimized meta tags for social sharing
- Semantic HTML structure

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Desktop**: ≥ 768px
- Uses Tailwind's `md:` breakpoint system

## ♿ Accessibility

- ARIA labels on interactive elements
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly
- Sufficient color contrast ratios

## 🔒 Performance

- Static page generation
- Image optimization via Next.js Image component
- Code splitting and lazy loading
- Optimized bundle size (222 kB first load)

## 🐛 Known Issues & Solutions

- **TypeScript CSS Import Warning**: Normal behavior, doesn't affect build
- **@tailwind Directive Warning**: Expected with Tailwind, safe to ignore
- **Inline Styles Lint Warning**: Used for dynamic values, doesn't affect functionality

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 🤝 Contributing

This is a landing page project for AUMP. For contributions or issues, please contact the development team.

## 👨‍💻 Author

**A2105s** - [GitHub](https://github.com/A2105s)

## 📄 License

This project is private and proprietary to Amity University Madhya Pradesh (AUMP).

## 🙏 Acknowledgments

- Amity University Madhya Pradesh for the project opportunity
- Next.js team for the amazing framework
- Three.js community for WebGL capabilities
- Tailwind CSS for the utility-first approach

---

Made with ❤️ for AUMP Faculty
