// Portfolio Configuration Data - All portfolio information
export const PORTFOLIO_CONFIG = {
  // Personal Information
  personal: {
    name: "Kishore A",
    title: "Full Stack Developer",
    bio: "Passionate developer building modern web applications with React and Node.js",
    email: "2005akishore@gmail.com",
    phone: "+91 6374870746",
    location: "Namakkal",
    resume: "https://drive.google.com/file/d/12jMI3pctcy3jsbkWiAR5znfjfQYjDkKa/view?usp=sharing", // Add your resume to public folder
    profileImage: "https://drive.google.com/file/d/1viLgRfb-fatr5WafJ-0GB-p5Gm8Veo6e/view?usp=sharing"
  },

  // Social Links
  social: {
    github: "https://github.com/kishore-anbalagan",
    linkedin: "https://linkedin.com/in/kishore-anbalagan",
    email: "2005akishore@gmail.com",
    portfolio: "https://yourportfolio.com"
  },

  // About Section
  about: {
    introduction: "I'm a passionate full-stack developer with expertise in React, Node.js, and modern web technologies.",
    highlights: [
      "3+ years of professional development experience",
      "Expert in React, JavaScript, and Node.js",
      "Specialized in responsive web design and user experience",
      "Passionate about clean code and best practices"
    ],
    description: "I love creating elegant solutions to complex problems. My journey in web development started with a curiosity about how things work, which has evolved into a career focused on building scalable, user-friendly applications."
  },

  // Skills
  skills: [
    {
      title: "Frontend",
      items: ["React", "JavaScript/TypeScript", "Tailwind CSS", "Framer Motion", "Next.js", "HTML5/CSS3"]
    },
    {
      title: "Backend",
      items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "REST APIs", "GraphQL"]
    },
    {
      title: "Tools & Platforms",
      items: ["Git/GitHub", "Docker", "AWS", "Firebase", "Vite", "Webpack"]
    },
    {
      title: "Soft Skills",
      items: ["Problem Solving", "Team Collaboration", "Project Management", "Communication"]
    }
  ],

  // Projects
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce platform with product catalog, shopping cart, and payment integration. Built with React, Node.js, and Stripe.",
      longDescription: "An advanced e-commerce solution featuring real-time inventory management, user authentication, order tracking, and integrated payment processing. Designed to handle thousands of concurrent users with optimized performance.",
      image: "https://via.placeholder.com/600x400/2563eb/ffffff?text=E-Commerce+Platform",
      techStack: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
      features: ["Product Catalog", "Shopping Cart", "Payment Integration", "Order Tracking", "User Dashboard"],
      demoLink: "https://demo.example.com",
      githubLink: "https://github.com/yourusername/ecommerce-platform",
      liveLink: "https://ecommerce-example.com"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates. Features include task creation, assignment, and progress tracking.",
      longDescription: "A responsive task management tool with advanced features like team collaboration, real-time notifications, and analytics dashboard. Supports multiple projects and team workspaces.",
      image: "https://via.placeholder.com/600x400/10b981/ffffff?text=Task+Management",
      techStack: ["React", "Express", "PostgreSQL", "Socket.io", "Docker"],
      features: ["Real-time Updates", "Team Collaboration", "Analytics", "Dark Mode"],
      demoLink: "https://demo.example.com",
      githubLink: "https://github.com/yourusername/task-manager",
      liveLink: "https://taskmanager-example.com"
    },
    {
      id: 3,
      title: "AI Chat Application",
      description: "An intelligent chat application powered by AI. Features include natural language processing and context-aware responses.",
      longDescription: "A modern chat application integrated with OpenAI API, featuring message history, file sharing, and AI-powered suggestions for improved user experience.",
      image: "https://via.placeholder.com/600x400/f59e0b/ffffff?text=AI+Chat+App",
      techStack: ["React", "OpenAI API", "Node.js", "Redis", "Firebase"],
      features: ["AI Responses", "Message History", "File Sharing", "User Authentication"],
      demoLink: "https://demo.example.com",
      githubLink: "https://github.com/yourusername/ai-chat",
      liveLink: "https://aichat-example.com"
    }
  ],

  // Contact Info
  contact: {
    title: "Let's Work Together",
    description: "I'm always interested in hearing about new projects and opportunities. Feel free to reach out!",
    email: "your.email@example.com",
    responseTime: "I'll get back to you within 24 hours"
  }
};
