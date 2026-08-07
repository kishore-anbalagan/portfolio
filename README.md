<<<<<<< HEAD
# 🚀 Developer Portfolio
=======
<<<<<<< HEAD
>>>>>>> c66c6406c6c1ca33acb5b42ae9e3e690c9977b83

# 🚀 Developer Portfolio
# added profile 
A modern porfolio hava been implemented
A modern, professional and fully-featured developer portfolio built with React, Vite, and Tailwind CSS. Includes a backend API for email handling and contact form processing.

## ✨ Features

### Frontend
- ⚡ **Fast & Modern** - Built with Vite and React 19
- 🎨 **Beautiful UI/UX** - Tailwind CSS with smooth animations
- 🌓 **Dark Mode** - Theme switching with persistence
- 📱 **Fully Responsive** - Mobile, tablet, and desktop
- 🎬 **Smooth Animations** - GSAP, Framer Motion, AOS
- 🧑‍💼 **Professional** - Clean, production-ready code
- ♿ **Accessible** - Semantic HTML and ARIA labels
- 📊 **SEO Ready** - Meta tags and structured data

### Backend
- 🔐 **Email Integration** - Nodemailer with Gmail support
- 🛡️ **Rate Limiting** - Prevent spam submissions
- ✅ **Form Validation** - Server-side validation
- 🚨 **Error Handling** - Comprehensive error messages
- 🔒 **CORS Protected** - Secure cross-origin requests

## 📋 Sections

1. **Navbar** - Sticky navigation with mobile menu & dark mode toggle
2. **Hero** - Eye-catching introduction with CTA buttons
3. **About** - Professional background and highlights
4. **Skills** - Categorized technical skills showcase
5. **Projects** - Featured projects with demo/GitHub links
6. **Contact** - Smart contact form with validation
7. **Footer** - Social links and back-to-top navigation

## 🚀 Quick Start

### Frontend Setup
```bash
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your email credentials
npm run dev
```

Visit `http://localhost:5173` for the frontend and `http://localhost:5000` for the API.

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/          # React components
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── ThreeBackground.jsx
│   │   └── WebGLBackground.jsx
│   ├── context/            # Context providers
│   │   └── ThemeContext.jsx
│   ├── data/               # Static data (NEW)
│   │   └── portfolio.data.js
│   ├── hooks/              # Custom hooks (NEW)
│   │   ├── useContactForm.js
│   │   ├── useThemeMode.js
│   │   └── useScrollAnimation.js
│   ├── utils/              # Utility functions (NEW)
│   │   ├── api.js
│   │   ├── constants.js
│   │   └── validation.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── backend/                 # Express API (NEW)
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── public/                 # Static assets
├── .env.example            # Frontend env template
├── .gitignore
├── SETUP_GUIDE.md         # Setup instructions
├── DEPLOY_GUIDE.md        # Deployment guide
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── eslint.config.js
```

## 📦 Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS
- Framer Motion
- GSAP
- AOS
- React Icons
- Three.js (for backgrounds)

### Backend
- Node.js
- Express.js
- Nodemailer
- CORS
- Rate Limiting

## 🎯 Next Steps

1. **Customize Data** - Edit `src/data/portfolio.data.js`
2. **Add Your Projects** - Update projects array
3. **Configure Email** - Set up `.env` in backend
4. **Deploy** - Follow [DEPLOY_GUIDE.md](DEPLOY_GUIDE.md)

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` to view the portfolio.

### Build for Production

```bash
npm run build
```

## Customization Guide

### 1. Personal Information

Update the following placeholders with your information:

#### Navbar (src/components/Navbar.jsx)
- Replace `"YourName"` with your name or logo

#### Hero (src/components/Hero.jsx)
- Replace `"Your Name"` with your name
- Update `"Full Stack Developer"` with your professional title
- Customize the tagline text

#### About (src/components/About.jsx)
- Replace all placeholder paragraphs with your story
- Update the statistics (years of experience, projects, clients)
- Add your hobbies and interests

#### Skills (src/components/Skills.jsx)
- Update the `skillCategories` array with your actual skills
- Add or remove skill categories as needed

#### Projects (src/components/Projects.jsx)
- Replace the `projects` array with your actual projects
- Update project titles, descriptions, tech stacks
- Add real demo and GitHub links
- Replace placeholder images with project screenshots

#### Contact (src/components/Contact.jsx)
- Update email address in `socialLinks`
- Add your social media profile links (GitHub, LinkedIn, Twitter)
- Update location information
- Configure form submission (see Form Setup section below)

#### Footer (src/components/Footer.jsx)
- Replace `"Your Name"` with your name

### 2. Form Setup

The contact form currently logs to console. To make it functional:

**Option 1: EmailJS (Recommended)**
```bash
npm install @emailjs/browser
```

Update src/components/Contact.jsx:
```javascript
import emailjs from '@emailjs/browser';

const handleSubmit = (e) => {
  e.preventDefault();
  
  emailjs.send(
    'YOUR_SERVICE_ID',
    'YOUR_TEMPLATE_ID',
    formData,
    'YOUR_PUBLIC_KEY'
  ).then(() => {
    setFormStatus('Message sent successfully!');
  }).catch(() => {
    setFormStatus('Failed to send message.');
  });
};
```

**Option 2: Formspree**
```jsx
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

**Option 3: Custom Backend**
Create your own API endpoint and update the `handleSubmit` function.

### 3. Styling Customization

#### Colors (tailwind.config.js)
```javascript
colors: {
  primary: '#2563eb',    // Change primary color
  secondary: '#1e293b',  // Change secondary color
}
```

#### Fonts (index.html)
Update the Google Fonts link to your preferred font family.

### 4. Images

Replace placeholder images in the Projects section:
- Add your project screenshots to `src/assets/` or `public/`
- Update image paths in src/components/Projects.jsx

Add a favicon:
- Replace `public/vite.svg` with your icon
- Update the icon reference in index.html

## Project Structure

```
portfolio/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx      # Navigation bar
│   │   ├── Hero.jsx        # Hero section
│   │   ├── About.jsx       # About section
│   │   ├── Skills.jsx      # Skills showcase
│   │   ├── Projects.jsx    # Projects gallery
│   │   ├── Contact.jsx     # Contact form
│   │   └── Footer.jsx      # Footer
│   ├── App.jsx             # Main component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── index.html
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Technologies Used

- **React** - UI library
- **Tailwind CSS** - Styling framework
- **Vite** - Build tool
- **Inter Font** - Typography

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Push the 'dist' folder to gh-pages branch
```

## Tips for Recruiters

- Keep content concise and impactful
- Use action verbs in project descriptions
- Quantify achievements where possible
- Ensure all links are working
- Test on multiple devices
- Keep it updated with latest projects

## License

This project is open source and available under the MIT License.

---

**Note**: Remember to replace all placeholder content before deployment!
=======
# portfolio
>>>>>>> 594553b9874444306b97c8e3976c3e5b2ffc0f23
