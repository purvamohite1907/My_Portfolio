# Portfolio Deployment Guide

## ✅ Pre-Deployment Checklist

### 1. Update Personal Information
Edit `src/config/personalInfo.ts` and update:
- [ ] Email address
- [ ] Phone number
- [ ] City/Location
- [ ] LinkedIn URL
- [ ] GitHub profile URL (already done: purvamohite1907)
- [ ] Education details
- [ ] Work experience
- [ ] Project repository names

### 2. Update Resume
- [ ] Replace `public/Purva Mohite Resume.pdf` with your latest resume
- [ ] Test "View Resume" and "Download Resume" buttons

### 3. Update Project Images (Optional)
- [ ] Replace SVG images in `public/projects/` with actual screenshots
- [ ] Or keep the current professional SVG illustrations

### 4. Test All Links
- [ ] Social media links (GitHub, LinkedIn, Email)
- [ ] Project "Code" buttons
- [ ] Project "Live Demo" buttons
- [ ] Resume download/view
- [ ] Navigation menu links

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to https://vercel.com
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository: `purvamohite1907/My_Portfolio`
   - Click "Deploy"
   - Done! Your site will be live in ~2 minutes

3. **Custom Domain (Optional)**
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

**Vercel Features:**
- ✅ Free hosting
- ✅ Automatic HTTPS
- ✅ Auto-deploy on git push
- ✅ Fast global CDN
- ✅ Perfect for React apps

### Option 2: Netlify

1. **Build your project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to https://netlify.com
   - Drag and drop the `dist` folder
   - Or connect your GitHub repository

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

### Option 3: GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add these scripts:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Add homepage**
   ```json
   "homepage": "https://purvamohite1907.github.io/My_Portfolio"
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: gh-pages branch
   - Save

### Option 4: Render

1. **Create account** at https://render.com
2. **New Static Site**
3. **Connect GitHub repository**
4. **Configure:**
   - Build Command: `npm run build`
   - Publish Directory: `dist`
5. **Deploy**

## 🔧 Build Commands

### Development
```bash
npm run dev
```
Opens at http://localhost:8080

### Production Build
```bash
npm run build
```
Creates optimized build in `dist` folder

### Preview Production Build
```bash
npm run preview
```

### Run Tests
```bash
npm run test
```

## 📝 Environment Variables (If Needed)

If you add any API keys or secrets:

1. **Create `.env` file** (already in .gitignore)
   ```
   VITE_API_KEY=your_key_here
   ```

2. **Use in code**
   ```typescript
   const apiKey = import.meta.env.VITE_API_KEY;
   ```

3. **Add to Vercel/Netlify**
   - Go to project settings
   - Add environment variables
   - Redeploy

## 🎨 Custom Domain Setup

### After Deployment:

1. **Buy a domain** (optional)
   - Namecheap, GoDaddy, Google Domains
   - Or use free subdomain from hosting provider

2. **Configure DNS**
   - Add A record or CNAME
   - Point to your hosting provider
   - Wait for DNS propagation (up to 48 hours)

3. **Enable HTTPS**
   - Most providers auto-enable SSL
   - Vercel/Netlify handle this automatically

## 📊 Analytics (Optional)

### Google Analytics
1. Create account at https://analytics.google.com
2. Get tracking ID
3. Add to `index.html` or use React package

### Vercel Analytics
- Built-in, just enable in dashboard
- Free tier available

## 🔍 SEO Optimization

Update `index.html`:
```html
<title>Purva Mohite - AI/ML Developer Portfolio</title>
<meta name="description" content="Portfolio of Purva Mohite - B.Tech AI/ML student specializing in full-stack development and machine learning">
<meta name="keywords" content="Purva Mohite, AI, ML, Developer, Portfolio, React">
```

Add `public/robots.txt` (already exists):
```
User-agent: *
Allow: /
```

## 🐛 Troubleshooting

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Images Not Loading
- Check image paths are correct
- Ensure images are in `public` folder
- Use `/` prefix for public folder paths

### 404 on Refresh
- Configure hosting for SPA routing
- Vercel: automatic
- Netlify: add `_redirects` file
- GitHub Pages: add 404.html

## 📱 Testing Before Deployment

1. **Test Locally**
   ```bash
   npm run build
   npm run preview
   ```

2. **Test Responsive Design**
   - Open DevTools (F12)
   - Toggle device toolbar
   - Test mobile, tablet, desktop

3. **Test All Features**
   - Navigation
   - Theme toggle
   - All buttons and links
   - Form submission
   - Resume download

4. **Check Performance**
   - Run Lighthouse audit in Chrome DevTools
   - Aim for 90+ scores

## 🎉 Post-Deployment

1. **Share Your Portfolio**
   - Add link to GitHub profile
   - Add to LinkedIn
   - Share on social media

2. **Monitor**
   - Check analytics
   - Fix any reported issues
   - Update content regularly

3. **Maintain**
   - Keep dependencies updated
   - Add new projects
   - Update resume
   - Refresh content

## 📞 Support

If you encounter issues:
1. Check the error message
2. Search on Stack Overflow
3. Check hosting provider docs
4. Review this guide

Your portfolio is ready to deploy! 🚀
