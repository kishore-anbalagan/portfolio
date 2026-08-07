// Portfolio Configuration Data - Kishore A
export const PORTFOLIO_CONFIG = {
  // Personal Information
  personal: {
    name: "Kishore A",
    shortName: "Kishore A",
    title: "AI & Data Science Student | Full Stack Developer",
    bio: "Aspiring Artificial Intelligence and Data Science student with hands-on experience in machine learning, deep learning and full-stack development. Proficient in building scalable, data-driven applications and applying AI techniques to solve real-world problems while continuously strengthening technical expertise.",
    email: "2005akishore@gmail.com",
    phone: "+91 6374870746",
    location: "Namakkal, Tamil Nadu, India",
    resume: "https://drive.google.com/file/d/12jMI3pctcy3jsbkWiAR5znfjfQYjDkKa/view?usp=sharing",
    profileImage: "https://lh3.googleusercontent.com/d/1viLgRfb-fatr5WafJ-0GB-p5Gm8Veo6e=w1000",
    experienceYears: "2+",
    completedProjects: "10+",
    clientSatisfaction: "100%"
  },

  // Social Links
  social: {
    github: "https://github.com/kishore-anbalagan",
    linkedin: "https://linkedin.com/in/kishore-anbalagan",
    email: "2005akishore@gmail.com",
    twitter: "https://github.com/kishore-anbalagan"
  },

  // About Section
  about: {
    introduction: "Hello! I'm Kishore A, an aspiring Artificial Intelligence and Data Science student with hands-on experience in machine learning, deep learning and full-stack development.",
    description: "Aspiring Artificial Intelligence and Data Science student with hands-on experience in machine learning, deep learning and full-stack development. Proficient in building scalable, data-driven applications and applying AI techniques to solve real-world problems while continuously strengthening technical expertise.",
    highlights: [
      "Hands-on experience in Machine Learning, Deep Learning and AI model application",
      "Proficient in Full-Stack Web Development (React, Node.js, Express, Tailwind CSS)",
      "Building scalable, data-driven applications to solve real-world problems",
      "Passionate about continuous learning and strengthening technical expertise"
    ]
  },

  // Education
  education: [
    {
      institution: "Kongu Engineering College",
      degree: "Bachelor of Technology in Artificial Intelligence and Data Science",
      details: "CGPA: 7.95",
      period: "2023 – 2027"
    },
    {
      institution: "Vivekananda Matric Higher Secondary School",
      degree: "Higher Secondary Certificate (HSC)",
      details: "Percentage: 91%",
      period: "2023"
    }
  ],

  // Certifications
  certifications: [
    {
      title: "Oracle Certified Professional: Java SE 17 Developer",
      issuer: "Oracle"
    },
    {
      title: "MongoDB Certified Associate Developer",
      issuer: "MongoDB"
    }
  ],

  // Skills
  skills: [
    {
      title: "AI & Data Science",
      category: "ai",
      items: ["Machine Learning", "Deep Learning", "Python", "Pandas", "NumPy", "Matplotlib", "Scikit-Learn", "XGBoost"]
    },
    {
      title: "Languages",
      category: "languages",
      items: ["C", "Python", "Java", "SQL", "HTML", "CSS", "JavaScript"]
    },
    {
      title: "Frontend Engineering",
      category: "frontend",
      items: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 & CSS3", "Vite"]
    },
    {
      title: "Backend Development",
      category: "backend",
      items: ["Node.js", "Express.js", "RESTful APIs", "Authentication (JWT)", "Razorpay Integration"]
    },
    {
      title: "Database & Cloud",
      category: "database",
      items: ["MongoDB", "PostgreSQL", "Firebase", "Git & GitHub"]
    },
    {
      title: "Tools & Professional Skills",
      category: "tools",
      items: ["Git", "GitHub", "MongoDB", "Postman", "VS Code", "Problem Solving"]
    }
  ],

  // Projects
  projects: [
    {
      id: 1,
      title: "Smart Agriculture Advisory System",
      category: "AI & Full Stack",
      description: "Built a full-stack platform for farmers to access expert advice, book appointments and manage product orders with secure role-based authentication and Razorpay payments.",
      longDescription: "Integrated AI-powered chatbot support and plant disease prediction using external ML APIs, with a responsive React interface and scalable MongoDB backend.",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=800&auto=format&fit=crop",
      techStack: ["React", "JavaScript", "Node.js", "Express", "MongoDB", "Machine Learning", "Razorpay"],
      features: ["Plant Disease ML Prediction", "AI Chatbot", "Razorpay Payments", "Role-Based Auth"],
      demoLink: "https://agriclinic.onrender.com",
      githubLink: "https://github.com/kishore-anbalagan/consultancy-project.git",
      hasLiveDemo: true
    },
    {
      id: 2,
      title: "Bus Booking System",
      category: "Full Stack",
      description: "Implemented a responsive Bus Booking System with real-time seat selection, search and booking validation for a seamless user experience.",
      longDescription: "Integrated MongoDB-backed data management and optimized client-side workflows using JavaScript to ensure reliable transaction processing.",
      image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=800&auto=format&fit=crop",
      techStack: ["JavaScript", "MongoDB", "HTML", "CSS", "Express"],
      features: ["Real-time Seat Selection", "Search & Validation", "Transaction Processing", "MongoDB Backend"],
      demoLink: "https://bus-booking-cnxe.onrender.com",
      githubLink: "https://github.com/kishore-anbalagan/bus-booking.git",
      hasLiveDemo: true
    },
    {
      id: 3,
      title: "Learning Management System (LMS)",
      category: "Full Stack",
      description: "Developed a role-based Learning Management System enabling course enrollment, progress monitoring and feedback workflows.",
      longDescription: "Delivered a responsive React and Tailwind interface with secure MongoDB integration for scalable user and course management.",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800&auto=format&fit=crop",
      techStack: ["React", "JavaScript", "MongoDB", "Tailwind CSS", "Node.js"],
      features: ["Role-Based Workflows", "Course Enrollment", "Progress Monitoring", "Responsive UI"],
      demoLink: null,
      githubLink: "https://github.com/kishore-anbalagan/learning-management-system.git",
      hasLiveDemo: false
    },
    {
      id: 4,
      title: "React Calculator",
      category: "Frontend",
      description: "Interactive React Calculator web application featuring responsive design, clean state management, and real-time evaluation.",
      longDescription: "Delivered a clean, responsive React interface hosted on Vercel with smooth keyboard event handling and operator validation.",
      image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=800&auto=format&fit=crop",
      techStack: ["React", "JavaScript", "CSS3", "Vercel"],
      features: ["Interactive UI", "Keyboard Input", "Operator Validation", "Vercel Hosted"],
      demoLink: "https://reactcaclulator.vercel.app",
      githubLink: "https://github.com/kishore-anbalagan/react-calculator",
      hasLiveDemo: true
    },
    {
      id: 5,
      title: "Big Mart Sales Prediction Using Machine Learning",
      category: "AI",
      description: "Constructed a predictive analytics pipeline to forecast product sales across multiple Big Mart outlets using historical retail data.",
      longDescription: "Benchmarked Random Forest, Decision Tree, XGBoost, KNN and AdaBoost models to identify the most accurate forecasting strategy.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
      techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-Learn", "XGBoost"],
      features: ["Sales Forecasting", "Model Benchmarking", "Predictive Analytics", "XGBoost & Random Forest"],
      demoLink: null,
      githubLink: "https://github.com/kishore-anbalagan/Machine-learning.git",
      hasLiveDemo: false
    },
    {
      id: 6,
      title: "Lung Cancer Prediction Using Deep Learning",
      category: "AI",
      description: "Developed a Convolutional Neural Network (CNN) deep learning model for early detection and classification of lung cancer from medical imaging data.",
      longDescription: "Engineered deep neural network architectures using TensorFlow and Keras, leveraging computer vision techniques for diagnostic image analysis and feature extraction.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
      techStack: ["Python", "Deep Learning", "TensorFlow", "Keras", "CNN", "OpenCV"],
      features: ["CNN Deep Neural Networks", "Early Cancer Detection", "Medical Image Analysis", "TensorFlow & Keras"],
      demoLink: null,
      githubLink: "https://github.com/kishore-anbalagan/Deep-learning.git",
      hasLiveDemo: false
    }
  ],

  // Contact Info
  contact: {
    title: "Let's Connect & Work Together",
    description: "I am actively seeking AI, Data Science, and Full-Stack engineering opportunities, freelance projects, and open-source collaborations. Feel free to reach out directly!",
    email: "2005akishore@gmail.com",
    responseTime: "Typically responds within 24 hours"
  }
};
