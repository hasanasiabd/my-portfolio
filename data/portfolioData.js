// data/portfolioData.js

export const personalData = {
  name: "MD. HASAN",
  designation: "Web Developer Specialist",
  bio: "I build fast, responsive, and modern web applications that deliver seamless user experiences and exceptional performance.",
  
  about: {
    experienceYears: "3+",
    title: "Passionate Web Developer Crafting Modern Digital Experiences",
    description: "I have been working in web development for over 3 years. My primary goal is to build clean UI, high-performance, and scalable web applications that provide the ultimate user experience.",
    highlights: [
      "3+ Years of Hands-on Web Development Experience",
      "Focus on Clean UI & High Performance",
      "Building Scalable & Secure Web Applications",
      "Modern Frontend & Robust Backend Integration"
    ]
  },

  skills: [
    {
      category: "Frontend Development",
      items: ["HTML", "CSS", "JavaScript (ES6+)", "React.js", "Next.js", "Tailwind CSS", "Bootstrap"]
    },
    {
      category: "Backend & Database",
      items: ["Node.js", "Express.js", "Next.js API", "MongoDB", "PostgreSQL", "MySQL"]
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "GitHub", "VS Code", "Vercel", "Figma"]
    }
  ],

  // Projects Section Data
  projects: [
    {
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce application built with Next.js, Tailwind CSS, and Stripe integration for seamless online shopping.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800",
      techStack: ["Next.js", "Tailwind CSS", "MongoDB", "Stripe"],
      liveLink: "#",
      githubLink: "https://github.com/hasanasiabd/ecommerce"
    },
    {
      title: "Task Management Web App",
      description: "An interactive productivity tool featuring dynamic drag-and-drop boards, user authentication, and real-time updates.",
      image: "/projects/taskmaster-preview.png",
      techStack: ["React.js", "Node.js", "Express.js", "PostgreSQL"],
      liveLink: "https://taskmaster-app-pink.vercel.app",
      githubLink: "https://github.com/hasanasiabd/taskmaster-app"
    },
    {
      title: "Modern Agency Portfolio",
      description: "A fast, sleek, and high-converting agency portfolio site featuring Framer Motion smooth animations and responsive dark mode.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      techStack: ["Next.js", "Tailwind CSS", "Framer Motion"],
      liveLink: "#",
      githubLink: "https://github.com/hasanasiabd"
    },
    {
      title: "LendLoop",
      description: "A neighborhood tool-lending platform built with Next.js, Clerk authentication, and a Convex backend — borrow what you need, lend what you don't.",
      image: "/projects/lendloop-preview.png",
      techStack: ["Next.js", "TypeScript", "Clerk", "Convex", "n8n"],
      liveLink: "https://lendloop-plum.vercel.app",
      githubLink: "https://github.com/hasanasiabd/lendloop"
    },
    {
      title: "DevGear Reviews",
      description: "A zero-database affiliate review site with product reviews, side-by-side comparison, and a Gemini AI shopping concierge, built with Next.js and TypeScript.",
      image: "/projects/devgear-preview.png",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Gemini AI"],
      liveLink: "https://affiliate-template-pro.vercel.app/",
      githubLink: "https://github.com/hasanasiabd/affiliate-template-pro"
    },
  ],

  socialLinks: {
    github: "https://github.com/hasanasiabd",
    linkedin: "https://www.linkedin.com/in/hasanasiabd/",
    email: "mailto:hasanasiabd@duck.com",
    twitter: "https://twitter.com/hasanasiabd",
    facebook: "https://www.facebook.com/hasanbdasia"
  },

  resumeLink: "/MD_HASAN_Resume.pdf",

  navLinks: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    { name: "Projects", href: "/projects" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ]
};
