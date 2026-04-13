# KP Handmade - Ecommerce Website

A modern, beautiful ecommerce website for a handmade gift and home decor shop. Built with Vue 3, Vite, Tailwind CSS, and integrated with Razorpay for payments.

## 🌸 Features

### Core Features
- ✅ Beautiful, responsive design with soft pastel theme
- ✅ Fast performance with Vite bundling
- ✅ Mobile-first responsive layout
- ✅ Product catalog with filtering and search
- ✅ Product detail pages with image gallery
- ✅ Shopping cart with localStorage persistence
- ✅ Checkout flow with Razorpay integration
- ✅ Order tracking
- ✅ Toast notifications
- ✅ Admin dashboard (mock)

### Pages Included
1. **Home** - Hero section, featured products, categories, gallery
2. **Shop** - Grid layout, category filtering, quick view
3. **Product Details** - Image gallery, reviews, recommendations
4. **Cart** - Shopping cart management
5. **Checkout** - User form and payment integration
6. **Success** - Order confirmation
7. **About** - Brand story and values
8. **Contact** - Contact form and information
9. **Admin Dashboard** - Statistics and management (mock)

### Technical Stack
- **Frontend**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: Vue Router
- **State Management**: Pinia
- **Payment**: Razorpay
- **Language**: TypeScript

## 📁 Project Structure

```
src/
├── assets/              # Styles and images
├── components/          # Reusable components
├── pages/              # Page components
├── stores/             # Pinia stores
├── composables/        # Composition functions
├── utils/              # Utilities
├── types/              # TypeScript types
├── data/               # Static data
└── router/             # Routing config
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env and add your Razorpay key

# Start development server
npm run dev
```

Visit `http://localhost:5173/`

### Build for Production

```bash
npm run build
npm run preview
```

## 💳 Razorpay Setup

1. Get API keys from [Razorpay Dashboard](https://dashboard.razorpay.com)
2. Add to `.env`:
   ```
   VITE_RAZORPAY_KEY_ID=your_test_key
   ```
3. Use test card: `4111 1111 1111 1111`

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the pastel theme colors

### Product Data
Update `src/data/products.json` with your products and images

### Pages & Content  
Modify Vue components in `src/pages/` and `src/components/`

## 📦 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload 'dist' folder to Netlify
```

### Docker
```bash
docker build -t kp-handmade .
docker run -p 3000:3000 kp-handmade
```

## 🔒 Security

- Never commit `.env` files with real keys
- Use environment variables for sensitive data
- Validate inputs on backend
- Keep dependencies updated: `npm audit`

## 📱 Browser Support

- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📊 Admin Dashboard

Mock admin dashboard at `/admin` showing:
- Product statistics
- Order history
- Revenue metrics

Connect to backend API for real functionality.

## 🧪 Testing Commands

```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
```

## 📚 Learn More

- [Vue 3 Documentation](https://vuejs.org)
- [Vite Documentation](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Razorpay Documentation](https://razorpay.com/docs)
- [Vue Router](https://router.vuejs.org)
- [Pinia](https://pinia.vuejs.org)

## 📝 License

MIT License - feel free to use commercially

## 👥 Support

- Email: hello@kphandmade.com
- WhatsApp: +91 98765 43210
- Instagram: @kphandmade

---

**Made with 💖 for handmade businesses**

*Petals shaped by hand, stories painted by heart.*
