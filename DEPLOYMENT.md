# 🚀 Deployment Guide - Animal Rescue Kochi Website

Complete guide to deploying the Animal Rescue Kochi website from development to production.

## Pre-Deployment Checklist

### 📋 Critical Tasks

#### 1. Content Verification
- [ ] Replace ALL placeholder contact numbers (`+91-XXXX-XXXXXX`)
- [ ] Verify emergency hotline number
- [ ] Confirm WhatsApp number for rescue reports
- [ ] Update email addresses
- [ ] Verify social media links (Instagram, Facebook)
- [ ] Add actual organization registration number
- [ ] Update organization address (if public-facing)
- [ ] Replace all mock animal data with real profiles
- [ ] Update impact metrics with real numbers
- [ ] Add actual rescue transformation stories

#### 2. Visual Assets
- [ ] Upload 40-80 puppy sequence frames to `/public/images/puppy-sequence/`
- [ ] Add real animal profile photos to `/public/images/animals/`
- [ ] Include before/after rescue photos to `/public/images/stories/`
- [ ] Add happy ending photos to `/public/images/happy-endings/`
- [ ] Create and add organization logo
- [ ] Generate favicons (16x16, 32x32, 180x180, 192x192, 512x512)
- [ ] Create Open Graph image (1200x630px) for social sharing

#### 3. Legal & Compliance
- [ ] Write and add Privacy Policy (`/app/privacy/page.tsx`)
- [ ] Write and add Terms of Service (`/app/terms/page.tsx`)
- [ ] Create Adoption Policy document
- [ ] Add transparency documents (annual reports, financials)
- [ ] Ensure GDPR/data protection compliance if applicable

#### 4. Functionality
- [ ] Set up newsletter/mailing list integration
- [ ] Integrate payment gateway (Razorpay, Stripe, etc.)
- [ ] Configure UPI payment links
- [ ] Connect CMS (if using Sanity, Contentful, etc.)
- [ ] Set up form submission handling
- [ ] Configure email notifications for rescue reports
- [ ] Test donation flow end-to-end

#### 5. Performance Optimization
- [ ] Compress all images (use WebP/AVIF format)
- [ ] Run Lighthouse audit (target 90+ scores)
- [ ] Test Core Web Vitals (LCP < 2.5s, FID < 100ms, CLS < 0.1)
- [ ] Implement image lazy loading verification
- [ ] Check mobile performance on real devices
- [ ] Test on slow 3G connection

#### 6. SEO & Analytics
- [ ] Add Google Analytics or privacy-friendly alternative
- [ ] Set up Google Search Console
- [ ] Verify sitemap.xml accessibility
- [ ] Check robots.txt configuration
- [ ] Add structured data (Schema.org markup)
- [ ] Test social media preview cards (Open Graph)
- [ ] Submit sitemap to search engines

## Environment Setup

### Environment Variables

Create `.env.local` for local development:

```env
# App Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# CMS (if using Sanity, Contentful, etc.)
NEXT_PUBLIC_CMS_URL=your-cms-url
CMS_API_KEY=your-cms-api-key
CMS_PREVIEW_SECRET=your-preview-secret

# Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Payment Gateway (Razorpay example)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxxxx
RAZORPAY_KEY_SECRET=your-secret-key

# Email Service (for form submissions)
SENDGRID_API_KEY=your-sendgrid-key
RESCUE_ALERT_EMAIL=rescue@animalrescuekochi.org

# WhatsApp Business API (if applicable)
WHATSAPP_PHONE_ID=your-phone-id
WHATSAPP_ACCESS_TOKEN=your-access-token
```

Create `.env.production` for production:

```env
NEXT_PUBLIC_SITE_URL=https://animalrescuekochi.org
# Add production values for all above variables
```

### Security Notes

⚠️ **Never commit `.env` files to Git!**

- Add `.env*` to `.gitignore` (already included)
- Use environment variables in hosting platform
- Rotate secrets regularly
- Use different keys for development and production

## Deployment Options

### Option 1: Vercel (Recommended - Easiest)

Vercel is built by the Next.js team and offers the best integration.

#### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

#### Step 2: Login to Vercel
```bash
vercel login
```

#### Step 3: Deploy
```bash
# From project root
cd animal-rescue-kochi

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

#### Step 4: Configure Environment Variables
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add all variables from `.env.production`
3. Redeploy after adding variables

#### Step 5: Connect Custom Domain
1. Go to Settings → Domains
2. Add `animalrescuekochi.org` and `www.animalrescuekochi.org`
3. Configure DNS records as instructed
4. Wait for SSL certificate (automatic)

**Vercel Benefits:**
- ✅ Automatic deployments on Git push
- ✅ Preview deployments for every branch
- ✅ Edge network (fast globally)
- ✅ Automatic SSL
- ✅ Zero configuration
- ✅ Free for non-commercial projects

### Option 2: Netlify

#### Step 1: Install Netlify CLI
```bash
npm i -g netlify-cli
```

#### Step 2: Build the Project
```bash
npm run build
```

#### Step 3: Deploy
```bash
netlify deploy --prod
```

#### Step 4: Configure
1. Set build command: `npm run build`
2. Set publish directory: `.next`
3. Add environment variables in Netlify dashboard

### Option 3: Self-Hosted (VPS/Cloud Server)

For full control, deploy on your own server.

#### Requirements
- Node.js 18+ installed
- Nginx or Apache
- PM2 for process management
- SSL certificate (Let's Encrypt)

#### Step 1: Build Production Bundle
```bash
npm run build
```

#### Step 2: Transfer to Server
```bash
rsync -avz --exclude 'node_modules' ./ user@your-server:/var/www/ark/
```

#### Step 3: Install Dependencies on Server
```bash
ssh user@your-server
cd /var/www/ark
npm ci --production
```

#### Step 4: Start with PM2
```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start npm --name "ark-website" -- start

# Save PM2 configuration
pm2 save

# Set up PM2 to start on boot
pm2 startup
```

#### Step 5: Configure Nginx

Create `/etc/nginx/sites-available/ark`:

```nginx
server {
    listen 80;
    server_name animalrescuekochi.org www.animalrescuekochi.org;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/ark /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### Step 6: SSL with Let's Encrypt
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d animalrescuekochi.org -d www.animalrescuekochi.org
```

### Option 4: Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner

WORKDIR /app
ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000

CMD ["node", "server.js"]
```

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    env_file:
      - .env.production
    restart: unless-stopped
```

Build and run:
```bash
docker-compose up -d
```

## Post-Deployment Tasks

### 1. DNS Configuration

Point your domain to hosting:

**For Vercel/Netlify:**
```
A     @     76.76.21.21 (example - use actual IP)
CNAME www   your-project.vercel.app
```

**For self-hosted:**
```
A     @     YOUR_SERVER_IP
A     www   YOUR_SERVER_IP
```

### 2. Email Setup

Configure email for forms:

1. Set up professional email (rescue@animalrescuekochi.org)
2. Configure SMTP or use service like SendGrid
3. Test form submissions
4. Set up autoresponders

### 3. Monitoring & Alerts

Set up monitoring:

- **Uptime**: UptimeRobot, Pingdom
- **Errors**: Sentry.io
- **Analytics**: Google Analytics, Plausible
- **Performance**: Vercel Analytics, Lighthouse CI

### 4. Backup Strategy

Regular backups:

- Database/CMS content (if applicable)
- User-uploaded images
- Configuration files
- SSL certificates

### 5. CDN Configuration

For faster global delivery:

- Enable Vercel Edge Network (automatic)
- Or configure Cloudflare
- Set appropriate cache headers

## Testing Before Launch

### Functionality Testing

```bash
# Local production build
npm run build
npm start

# Test all critical paths:
# - Homepage loads correctly
# - Animal cards display
# - Navigation works on mobile
# - Forms submit (test mode)
# - Donation flow works
# - Emergency contact clickable
```

### Cross-Browser Testing

Test on:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (desktop & iOS)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Android)

### Device Testing

Test on:
- ✅ Desktop (1920x1080, 1366x768)
- ✅ Tablet (iPad, Android tablet)
- ✅ Mobile (iPhone, Android phones)
- ✅ Small screens (320px width)

### Performance Testing

```bash
# Install Lighthouse CLI
npm install -g lighthouse

# Run audit
lighthouse https://animalrescuekochi.org --view
```

Target scores:
- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 95+
- **SEO**: 95+

## Launch Day Checklist

### 1 Week Before
- [ ] Final content review
- [ ] Test all forms
- [ ] Verify contact information
- [ ] Check payment integration
- [ ] Run security audit
- [ ] Backup everything

### 1 Day Before
- [ ] Deploy to production
- [ ] Test on production URL
- [ ] Verify SSL certificate
- [ ] Check redirects
- [ ] Test mobile experience
- [ ] Verify analytics tracking

### Launch Day
- [ ] Final smoke test
- [ ] Update DNS (if needed)
- [ ] Monitor error logs
- [ ] Check analytics
- [ ] Announce on social media
- [ ] Send to team for review

### After Launch
- [ ] Submit to Google Search Console
- [ ] Monitor performance
- [ ] Check for any errors
- [ ] Gather user feedback
- [ ] Plan iteration improvements

## Maintenance

### Regular Tasks

**Daily:**
- Monitor rescue report submissions
- Check donation confirmations
- Review error logs

**Weekly:**
- Update animal listings
- Add new rescue stories
- Review analytics
- Backup content

**Monthly:**
- Update impact metrics
- Security updates (`npm audit`)
- Performance review
- Content refresh

**Quarterly:**
- Dependency updates
- Feature additions based on feedback
- Deep performance audit
- SEO review

## Rollback Plan

If something goes wrong:

**Vercel:**
```bash
# Revert to previous deployment
vercel rollback
```

**Self-hosted:**
```bash
# Keep previous build
mv .next .next.backup
# Restore old version
mv .next.old .next
pm2 restart ark-website
```

## Support & Troubleshooting

### Common Issues

**Build fails:**
- Check Node.js version (18+)
- Clear `.next` folder: `rm -rf .next`
- Delete `node_modules`: `rm -rf node_modules`
- Reinstall: `npm install`

**Images not loading:**
- Verify file paths are correct
- Check image files exist in `/public/images/`
- Ensure Next.js Image domain configuration

**Forms not submitting:**
- Check API routes
- Verify environment variables
- Check CORS configuration
- Review server logs

**Performance issues:**
- Optimize images
- Enable caching
- Use CDN
- Lazy load below-fold content

## Getting Help

- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Support**: https://vercel.com/support
- **Project README**: See main README.md

---

**Ready to launch? Let's give every animal their main-character ending! 🐕💕**
