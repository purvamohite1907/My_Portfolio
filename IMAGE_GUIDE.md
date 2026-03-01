# Image Guide for Portfolio

## Project Images

Your portfolio now includes beautiful SVG illustrations for each project. You can replace these with your own screenshots or images.

### Current Project Images

Located in `public/projects/`:
- `roombridge.svg` - RoomBridge project illustration
- `realestate.svg` - Real Estate Management illustration  
- `rockfall.svg` - Rockfall Detection illustration

### How to Add Your Own Images

1. **Take Screenshots** of your projects
   - Recommended size: 800x600px or 1200x800px
   - Format: PNG, JPG, or SVG
   - Show the main interface or key features

2. **Add Images to Project Folder**
   ```
   public/projects/
   ├── roombridge.png (or .jpg)
   ├── realestate.png
   └── rockfall.png
   ```

3. **Update Projects Component**
   Edit `src/components/Projects.tsx`:
   ```typescript
   const projects = [
     {
       title: 'RoomBridge',
       // ... other properties
       image: '/projects/roombridge.png', // Change extension
     },
     // ... other projects
   ];
   ```

### Image Best Practices

- **Resolution**: Use high-quality images (at least 800px wide)
- **Aspect Ratio**: 4:3 or 16:9 works best
- **File Size**: Optimize images (keep under 500KB each)
- **Format**: 
  - PNG for screenshots with transparency
  - JPG for photos
  - SVG for illustrations (current)

### Adding More Projects

To add more projects with images:

1. Add project image to `public/projects/`
2. Update the projects array in `src/components/Projects.tsx`
3. Follow the same structure as existing projects

## Section Icons

Each section now has an animated icon:
- About: User icon
- Skills: Code icon
- Experience: Briefcase icon
- Projects: Folder icon
- Achievements: Trophy icon
- Resume: File icon
- Contact: Message icon

These are automatically generated and animated!

## Profile Picture

Your profile picture is located at:
```
src/assets/profile.jpeg
```

To update:
1. Replace the file with your photo
2. Keep the same filename, or
3. Update the import in `src/components/Hero.tsx`

### Profile Picture Tips
- Use a professional headshot
- Square aspect ratio (1:1) works best
- Minimum 400x400px
- Clear, well-lit photo
- Neutral or professional background
