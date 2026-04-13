# Deployment Guide - KP Handmade

Complete guide to deploy your ecommerce website to production.

## 📋 Pre-Deployment Checklist

- [ ] Update product images in `src/data/products.json`
- [ ] Set real Razorpay keys in `.env.production`
- [ ] Update contact information (email, phone, WhatsApp)
- [ ] Update meta tags in `index.html` and router
- [ ] Review and customize all text content
- [ ] Test checkout flow with real payment
- [ ] Set up SSL certificate (HTTPS)
- [ ] Configure domain name
- [ ] Set up email notifications (optional)

## 🚀 Deployment Options

### 1. Vercel (Recommended - Zero Configuration)

**Pros:**
- Automatic deployments on push
- Free SSL
- CDN included
- Auto-scaling
- Environment variables UI

**Steps:**

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Add environment variables in Vercel dashboard:
   - Go to Settings → Environment Variables
   - Add `VITE_RAZORPAY_KEY_ID` with production key

5. Automatic deployments:
   - Every push to main branch auto-deploys
   - Previous deployments preserved as snapshots

**Domain Setup:**
```
vercel.json (optional):
{
  "domains": ["kphandmade.com", "www.kphandmade.com"]
}
```

### 2. Netlify

**Steps:**

1. Connect repository:
   - Go to https://netlify.com
   - Click "New site from Git"
   - Select your repository

2. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

3. Add environment variables:
   - Go to Site settings → Build & deploy
   - Add `VITE_RAZORPAY_KEY_ID`

4. Custom domain:
   - Go to Domain settings
   - Change site name or add custom domain

### 3. AWS Amplify

**Steps:**

```bash
npm install -g @aws-amplify/cli
amplify init
amplify add hosting
amplify publish
```

Browse at generated URL.

### 4. GitHub Pages

**Steps:**

1. Update `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/kp-handmade/' // if deploying to subdirectory
})
```

2. Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

3. Enable GitHub Pages in repository settings

### 5. Docker Deployment

**Create `Dockerfile`:**

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

**Build and run:**
```bash
docker build -t kp-handmade .
docker run -p 3000:3000 \
  -e VITE_RAZORPAY_KEY_ID=your_key \
  kp-handmade
```

**Deploy to Docker Hub:**
```bash
docker tag kp-handmade yourusername/kp-handmade
docker push yourusername/kp-handmade
```

## 🌐 Domain & DNS Setup

### Setting up Custom Domain

1. **Register domain** at:
   - GoDaddy
   - Namecheap
   - Google Domains
   - AWS Route53

2. **Point DNS to Vercel:**
   - Login to Vercel
   - Go to project settings
   - Add domain
   - Copy DNS records
   - Update DNS records at registrar

3. **Set up SSL:**
   - Most providers auto-enable (Vercel, Netlify)
   - Verify certificate in provider dashboard

4. **Email forwarding:**
   - Set up MX records for email
   - Forward admin@kphandmade.com to your email

## 🔒 Environment Variables

### Production `.env.production`

```bash
# Razorpay
VITE_RAZORPAY_KEY_ID=rzp_live_abc123...

# API
VITE_API_BASE_URL=https://api.kphandmade.com

# Analytics
VITE_ANALYTICS_ID=your_analytics_id
```

### Vercel/Netlify Setup
1. Go to project settings
2. Add environment variables
3. Mark as production
4. Deploy

## 📊 Analytics & Monitoring

### Google Analytics

1. Create property at https://analytics.google.com
2. Get measurement ID
3. Add to `.env`:
```bash
VITE_GA_ID=G-XXXXXXXXXX
```

4. Add to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Error Tracking (Sentry)

1. Create account at https://sentry.io
2. Install:
```bash
npm install @sentry/vue
```

3. Initialize in `main.ts`:
```typescript
import * as Sentry from '@sentry/vue'

Sentry.init({
  dsn: 'your-sentry-dsn',
  environment: 'production',
})
```

## ⚡ Performance Optimization

### Pre-deployment checks:

```bash
# Check bundle size
npm run build

# Analyze bundle
npm install -g vite-plugin-visualizer
```

### Optimizations already implemented:
- ✅ Code splitting with lazy routes
- ✅ Image optimization placeholders
- ✅ CSS minification with Tailwind
- ✅ JavaScript minification with Vite
- ✅ Gzip compression

### Additional steps:
1. Optimize images (use WebP format)
2. Implement image lazy loading
3. Set up HTTP/2 caching headers
4. Enable Brotli compression

## 🔄 CI/CD Pipeline

### GitHub Actions Example

`.github/workflows/ci-cd.yml`:

```yaml
name: Build and Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## 📱 Mobile Optimization

- ✅ Responsive design already implemented
- ✅ Touch-friendly buttons (48px minimum)
- ✅ Fast loading with Vite
- ✅ Mobile-first CSS

### Test on:
- iPhone 12/13/14
- Android devices
- Tablet devices
- Use Chrome DevTools mobile emulation

## 🛡️ Security Checklist

- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] Dependencies updated (`npm audit`)
- [ ] No secrets in version control
- [ ] Rate limiting on API
- [ ] Input validation on frontend
- [ ] CORS properly configured
- [ ] Content Security Policy headers set

### Add to Vercel `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

## 📞 Support & Monitoring

### Set up alerts:
1. Uptime monitoring (UptimeRobot)
2. Error tracking (Sentry)
3. Analytics (Google Analytics)
4. Log monitoring (CloudWatch, Datadog)

### Maintenance:
1. Update dependencies monthly
2. Monitor security patches
3. Review analytics monthly
4. Test checkout monthly

## 🎉 Post-Deployment

### After going live:

1. **Verify everything works:**
   - Test all pages
   - Test checkout with real payment
   - Verify emails are sent
   - Check analytics

2. **SEO Setup:**
   - Submit sitemap to Google Search Console
   - Add robots.txt
   - Verify meta tags
   - Set up search console alerts

3. **Marketing:**
   - Add pixel tracking (Facebook, etc)
   - Set up email campaigns
   - Social media links
   - Press release

4. **Monitoring:**
   - Set up uptime alerts
   - Error tracking alerts
   - Daily log checks

## 🆘 Troubleshooting

### Build fails:
```bash
npm install
npm run build --verbose
```

### Deployment fails:
- Check environment variables
- Verify Node version (16+)
- Check disk space
- See deployment logs

### Site not accessible:
- DNS propagation (24-48 hours)
- Check domain settings
- Verify SSL certificate
- Clear browser cache

## 📚 Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Vue 3 Deployment](https://vuejs.org/guide/best-practices/production-deployment.html)
- [Vite Deployment](https://vite.dev/guide/static-deploy.html)

---

**Need help?** Contact: hello@kphandmade.com
