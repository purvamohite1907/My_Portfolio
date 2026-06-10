# How to Update Your Portfolio Information

## Quick Start

All your personal information is centralized in one file for easy updates:

**File to Edit:** `src/config/personalInfo.ts`

## Step-by-Step Guide

### 1. Update Contact Information

```typescript
contact: {
  email: "your.email@example.com",     // Your email address
  phone: "+91 1234567890",              // Your phone number
  location: "India",                    // Your country
  city: "Mumbai",                       // Your city
},
```

### 2. Update Social Links

```typescript
social: {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourprofile",
  twitter: "https://twitter.com/yourhandle",  // Optional
  portfolio: "https://yourwebsite.com",       // Optional
},
```

### 3. Update Education

```typescript
education: [
  {
    degree: "B.Tech in Artificial Intelligence & Machine Learning",
    institution: "Your University Name",
    location: "City, State",
    duration: "2022 - 2026",
    cgpa: "8.48",
    highlights: [
      "Your achievement 1",
      "Your achievement 2",
    ]
  },
  // Add more education entries...
],
```

### 4. Update Experience

```typescript
experience: [
  {
    title: "Your Job Title",
    company: "Company Name",
    location: "City/Remote",
    duration: "Month Year - Month Year",
    responsibilities: [
      "What you did",
      "Your achievements",
      "Technologies used",
    ]
  },
  // Add more experience entries...
],
```

### 5. Update Projects

```typescript
projects: [
  {
    name: "Project Name",
    subtitle: "Short Description",
    description: "Detailed description of your project",
    technologies: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/yourusername/project",
    live: "https://project-demo.com",
    image: "/projects/project-image.svg",
    highlights: [
      "Key feature 1",
      "Key feature 2",
    ]
  },
  // Add more projects...
],
```

### 6. Update Skills

```typescript
skills: {
  programming: ["Java", "Python", "JavaScript"],
  webDevelopment: ["React", "Node.js", "HTML", "CSS"],
  databases: ["MySQL", "MongoDB"],
  aiml: ["TensorFlow", "Machine Learning"],
  tools: ["Git", "VS Code", "Docker"],
  coreSubjects: ["DSA", "OOP", "DBMS"],
},
```

### 7. Update Achievements

```typescript
achievements: [
  {
    title: "Achievement Title",
    description: "What you achieved",
    year: "2024"
  },
  // Add more achievements...
],
```

## Where Information Appears

- **Hero Section**: Name, tagline, social links
- **About Section**: Summary, education highlights
- **Contact Section**: Email, phone, location
- **Footer**: Name, social links, copyright
- **Resume Section**: All information combined

## Adding Your Resume PDF

1. Place your resume PDF in the `public` folder
2. Name it `Purva Mohite Resume.pdf` (or update the link)
3. The download button will automatically use it

## Tips

- Keep descriptions concise and impactful
- Use action verbs for responsibilities
- Highlight quantifiable achievements
- Update social links to your actual profiles
- Test all links after updating

## Need Help?

If you need to add more sections or customize further, the main components are in:
- `src/components/Hero.tsx`
- `src/components/About.tsx`
- `src/components/Contact.tsx`
- `src/components/Footer.tsx`
- `src/components/Projects.tsx`
- `src/components/Experience.tsx`

All these components now use `personalInfo` from the config file!

author - purva 