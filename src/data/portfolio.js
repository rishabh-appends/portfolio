export const portfolioData = {
  brand: 'RISHABH.G',
  personal: {
    name: 'Rishabh Gupta',
    intro: "HELLO, WORLD! I'M",
    tagline: "Building things for the web. Exploring what's possible.",
    description:
      "I'm a first-year Computer Science Engineering – Data Science Analytics student at IIIT Sonepat, interested in software development, AI, web technologies, and building products that solve real-world problems.",
    degree: 'Bachelor of Technology (B.Tech)',
    college: 'Indian Institute of Information Technology, Sonepat',
    collegeShort: 'IIIT Sonepat',
    branch: 'Computer Science Engineering – Data Science Analytics',
    currentYear: 'First Year',
    location: 'India',
    email: 'rishabhgupta.appends@gmail.com',
    availability: 'Open to opportunities',
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ],

  aboutBento: [
    {
      id: 'profile',
      label: 'PROFILE',
      title: 'Rishabh Gupta',
      subtitle: 'Based in India',
      span: 'md:col-span-2',
      accent: 'from-blue-500/15 via-cyan-400/10 to-transparent',
    },
    {
      id: 'education',
      label: 'EDUCATION',
      title: 'B.Tech — IIIT Sonepat',
      subtitle: 'Indian Institute of Information Technology, Sonepat',
      span: 'md:col-span-2',
      accent: 'from-violet-500/15 via-fuchsia-400/10 to-transparent',
    },
    {
      id: 'branch',
      label: 'BRANCH',
      title: 'Computer Science Engineering – Data Science Analytics',
      subtitle: 'Undergraduate Specialization',
      span: 'md:col-span-3',
      accent: 'from-pink-500/15 via-rose-400/10 to-transparent',
    },
    {
      id: 'year',
      label: 'CURRENT YEAR',
      title: 'First Year',
      subtitle: 'Early builder & explorer',
      description: 'B.Tech Undergraduate',
      span: 'md:col-span-1',
      accent: 'from-lime-500/20 via-emerald-400/10 to-transparent',
    },
    {
      id: 'interests',
      label: 'INTERESTS',
      title: 'What excites me',
      tags: [
        'Software Development',
        'Web Development',
        'AI',
        'Data Science',
        'Product Building',
      ],
      span: 'md:col-span-2',
      accent: 'from-orange-500/15 via-pink-400/10 to-transparent',
    },
    {
      id: 'focus',
      label: 'CURRENT FOCUS',
      title: 'Learning by shipping',
      subtitle:
        'Learning programming, building projects, participating in hackathons, and exploring modern development technologies.',
      span: 'md:col-span-2',
      accent: 'from-cyan-500/15 via-blue-400/10 to-transparent',
    },
  ],

  education: [
    {
      degree: 'Bachelor of Technology (B.Tech)',
      institution: 'Indian Institute of Information Technology, Sonepat',
      branch: 'Computer Science Engineering – Data Science Analytics',
      status: 'First Year',
      location: 'India',
    },
  ],

  projects: [
    {
      id: '01',
      title: 'OfferGuard',
      category: 'Cybersecurity / Web Development',
      badge: 'INCURSION 2027',
      status: 'Live',
      description:
        'A project developed for INCURSION 2027, focused on helping users identify suspicious or potentially fraudulent opportunities and making digital opportunity verification more accessible.',
      technologies: ['Web Application', 'Opportunity Verification'],
      liveUrl: 'https://offerguard-2027-three.vercel.app/',
      githubUrl: 'https://github.com/hemantmeena0510/Offerguard-2027',
      previewTheme: 'from-blue-600 via-cyan-500 to-violet-600',
      featured: true,
    },
    {
      id: '02',
      title: 'MISPLACED',
      category: 'AI / Cybersecurity / Student Safety',
      badge: 'Concept',
      status: 'Concept',
      description:
        'A scam-detection concept designed for students and freshers in India, addressing fraudulent opportunities and online scams.',
      technologies: ['AI Concept', 'Student Safety'],
      liveUrl: null,
      githubUrl: null,
      previewTheme: 'from-violet-600 via-fuchsia-500 to-rose-500',
      featured: false,
    },
    {
      id: '03',
      title: 'Central Sports Network (CSN)',
      category: 'SportsTech / EsportsTech',
      badge: 'Concept',
      status: 'Concept',
      description:
        'A sports-tech and esports ecosystem concept connecting players, colleges, universities, clubs, and tournaments through a persistent player identity.',
      technologies: ['Ecosystem Concept', 'Player Identity'],
      liveUrl: null,
      githubUrl: null,
      previewTheme: 'from-orange-500 via-pink-500 to-lime-500',
      featured: false,
    },
  ],

  skills: [
    {
      category: 'Programming',
      accent: 'from-blue-500 to-cyan-400',
      items: ['C', 'JavaScript'],
    },
    {
      category: 'Frontend',
      accent: 'from-violet-500 to-fuchsia-500',
      items: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      category: 'Development Tools',
      accent: 'from-rose-500 to-orange-400',
      items: ['Git', 'GitHub', 'VS Code', 'GitHub Copilot'],
    },
    {
      category: 'AI-Assisted Development',
      accent: 'from-emerald-500 to-lime-500',
      items: ['ChatGPT', 'Claude', 'AI-assisted coding tools'],
    },
  ],

  experience: [
    {
      section: 'Hackathons',
      active: true,
      items: [
        {
          title: 'INCURSION 2027 Participation',
          context: 'Hackathon Project — OfferGuard',
          detail:
            'Participated in INCURSION 2027, designing and building OfferGuard to help users identify suspicious or potentially fraudulent opportunities.',
          link: 'https://offerguard-2027-three.vercel.app/',
          linkLabel: 'View OfferGuard',
        },
      ],
    },
    {
      section: 'Collaborative Projects',
      active: true,
      items: [
        {
          title: 'Building OfferGuard',
          context: 'Team Collaboration',
          detail:
            'Collaborated with teammates on OfferGuard, contributing to turning an opportunity-verification idea into a deployed web application.',
          link: 'https://github.com/hemantmeena0510/Offerguard-2027',
          linkLabel: 'View Repository',
        },
      ],
    },
    {
      section: 'Technical Events',
      active: false,
      placeholder:
        'Actively participating in campus tech communities, workshops, and upcoming developer events.',
    },
    {
      section: 'Internships',
      active: false,
      placeholder:
        'Currently a first-year B.Tech student — actively learning, building projects, and open to future internship opportunities.',
    },
    {
      section: 'Certifications',
      active: false,
      placeholder:
        'Focused on hands-on project building and foundational computer science coursework. Verified certifications will be listed here.',
    },
    {
      section: 'Achievements',
      active: false,
      placeholder:
        'Just getting started in my engineering journey — milestones and recognitions will be added as they happen.',
    },
  ],

  socials: [
    {
      name: 'GitHub',
      username: '@rishabh-appends',
      url: 'https://github.com/rishabh-appends',
      description: 'Open-source code, experiments, and project repositories.',
      external: true,
    },
    {
      name: 'LinkedIn',
      username: 'rishabhgupta-appends',
      url: 'https://www.linkedin.com/in/rishabhgupta-appends',
      description: 'Academic journey, collaborations, and professional network.',
      external: true,
    },
    {
      name: 'X / Twitter',
      username: '@rishabh_appends',
      url: 'https://x.com/rishabh_appends',
      description: 'Thoughts on tech, building in public, and discoveries.',
      external: true,
    },
    {
      name: 'Email',
      username: 'rishabhgupta.appends@gmail.com',
      url: 'mailto:rishabhgupta.appends@gmail.com',
      description: 'Direct line for opportunities, hackathons, or a quick hello.',
      external: false,
    },
  ],

  contact: {
    heading: 'HAVE SOMETHING INTERESTING IN MIND?',
    description:
      "Whether it's an opportunity, a collaboration, or just a conversation about technology, I'd love to hear from you.",
  },
};
