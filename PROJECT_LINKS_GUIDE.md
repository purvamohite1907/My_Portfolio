# Project Links Guide

## ✅ Current Setup

Your project links are now configured to point to your GitHub repositories!

### GitHub Profile
```
https://github.com/purvamohite1907
```

### Current Project Links

All projects now link to your GitHub repositories:

1. **RoomBridge**
   - Code: `https://github.com/purvamohite1907/RoomBridge`
   - Live Demo: `https://github.com/purvamohite1907/RoomBridge`

2. **Real Estate Management**
   - Code: `https://github.com/purvamohite1907/Real-Estate-Management`
   - Live Demo: `https://github.com/purvamohite1907/Real-Estate-Management`

3. **Rockfall Detection**
   - Code: `https://github.com/purvamohite1907/Rockfall-Detection`
   - Live Demo: `https://github.com/purvamohite1907/Rockfall-Detection`

## 🔄 How to Update Project Links

### Option 1: Update in Config File (Recommended)

Edit `src/config/personalInfo.ts`:

```typescript
projects: [
  {
    name: "Your Project Name",
    // ... other fields
    github: "https://github.com/purvamohite1907/your-repo-name",
    live: "https://your-live-demo-url.com", // Or GitHub repo if no live demo
  }
]
```

### Option 2: Different Links for Code vs Live Demo

If you have a live demo URL (deployed version), you can set different links:

```typescript
{
  name: "RoomBridge",
  github: "https://github.com/purvamohite1907/RoomBridge", // Code button
  live: "https://roombridge.vercel.app", // Live Demo button (if deployed)
}
```

## 📝 Update Your Actual Repository Names

Make sure to update the repository names in the config to match your actual GitHub repos:

1. Check your GitHub profile: https://github.com/purvamohite1907
2. Find the exact repository names
3. Update in `src/config/personalInfo.ts`

Example:
```typescript
// If your repo is named "roombridge-app" instead of "RoomBridge"
github: "https://github.com/purvamohite1907/roombridge-app",
live: "https://github.com/purvamohite1907/roombridge-app",
```

## 🚀 Deploying Your Projects

If you want to deploy your projects and have live demos:

### Popular Deployment Options:

1. **Vercel** (Best for React/Next.js)
   - Free hosting
   - Automatic deployments from GitHub
   - Custom domains
   - https://vercel.com

2. **Netlify** (Great for static sites)
   - Free hosting
   - Continuous deployment
   - https://netlify.com

3. **GitHub Pages** (Free, built into GitHub)
   - Perfect for static sites
   - Easy setup
   - https://pages.github.com

4. **Render** (Good for full-stack apps)
   - Free tier available
   - Supports databases
   - https://render.com

### After Deploying:

Update the `live` URL in your config:
```typescript
{
  name: "RoomBridge",
  github: "https://github.com/purvamohite1907/RoomBridge",
  live: "https://roombridge.vercel.app", // Your deployed URL
}
```

## 🎯 Button Behavior

- **Code Button** (GitHub icon) → Opens the `github` URL
- **Live Demo Button** (External link icon) → Opens the `live` URL

Both buttons open in a new tab for better user experience!

## 📱 Testing

To test your links:
1. Click the "Code" button → Should open GitHub repository
2. Click "Live Demo" button → Should open GitHub repository (or live demo if deployed)
3. Verify links work in both desktop and mobile views

Your project links are now properly configured! 🎉
