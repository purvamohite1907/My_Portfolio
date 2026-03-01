# Resume Setup Guide

## ✅ Current Setup

Your resume functionality is now fully configured!

### Resume File Location
```
public/Purva Mohite Resume.pdf
```

### How It Works

1. **View Resume Button** - Opens your PDF in a new browser tab
2. **Download Resume Button** - Downloads the PDF to user's computer
3. **Hero Section Button** - Scrolls to the Resume section

## 🔄 How to Update Your Resume

### Option 1: Replace the Existing File
1. Go to the `public` folder
2. Replace `Purva Mohite Resume.pdf` with your new resume
3. Keep the same filename: `Purva Mohite Resume.pdf`
4. Done! The buttons will automatically use the new file

### Option 2: Use a Different Filename
1. Add your resume to the `public` folder (e.g., `My_Resume.pdf`)
2. Update the filename in `src/components/Resume.tsx`:

```typescript
const handleDownload = () => {
  const link = document.createElement('a');
  link.href = '/My_Resume.pdf';  // Change this
  link.download = 'My_Resume.pdf';  // And this
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const handleView = () => {
  window.open('/My_Resume.pdf', '_blank');  // Change this
};
```

## 📍 Where Resume Buttons Appear

1. **Hero Section** (Top of page)
   - "View Resume" button - Scrolls to Resume section

2. **Resume Section** (Dedicated section)
   - "View Resume PDF" button - Opens PDF in new tab
   - "Download Resume" button - Downloads PDF

3. **Navbar**
   - "Resume" link - Scrolls to Resume section

## 🎨 Resume Section Features

The Resume section includes:
- ✅ Animated section icon
- ✅ Two action buttons (View & Download)
- ✅ Preview cards showing:
  - Education highlights
  - Technical skills
  - Experience summary
  - Achievements

## 📝 Tips for Your Resume PDF

- **File Size**: Keep under 2MB for fast loading
- **Format**: PDF is recommended (universal compatibility)
- **Filename**: Use descriptive names without special characters
- **Content**: Ensure it's up-to-date and professional

## 🔗 Direct Links

Users can access your resume via:
- Navigation menu → Resume
- Hero section → View Resume button
- Resume section → View/Download buttons
- Direct URL: `yourwebsite.com/#resume`

## 🚀 Testing

To test the resume functionality:
1. Click "View Resume PDF" - Should open in new tab
2. Click "Download Resume" - Should download the file
3. Check that the PDF displays correctly
4. Verify the filename when downloaded

## 📱 Mobile Friendly

All resume buttons work perfectly on:
- Desktop browsers
- Mobile devices
- Tablets
- All modern browsers

Your resume is now ready to be viewed and downloaded by visitors!
