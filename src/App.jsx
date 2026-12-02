import React, { useState, useEffect, useRef } from 'react';

// Custom inline SVG Icons to eliminate external dependency imports
const Github = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const Linkedin = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"></path>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Mail = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const Code = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="16 18 22 12 16 6"></polyline>
    <polyline points="8 6 2 12 8 18"></polyline>
  </svg>
);

const Terminal = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="4 17 10 11 4 5"></polyline>
    <line x1="12" y1="19" x2="20" y2="19"></line>
  </svg>
);

const Sparkles = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"></path>
  </svg>
);

const Menu = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const X = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const Send = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const ExternalLink = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const ChevronUp = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);

const Server = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
    <line x1="6" y1="6" x2="6.01" y2="6"></line>
    <line x1="6" y1="18" x2="6.01" y2="18"></line>
  </svg>
);

const Cpu = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
    <rect x="9" y="9" width="6" height="6"></rect>
    <line x1="9" y1="1" x2="9" y2="4"></line>
    <line x1="15" y1="1" x2="15" y2="4"></line>
    <line x1="9" y1="20" x2="9" y2="23"></line>
    <line x1="15" y1="20" x2="15" y2="23"></line>
    <line x1="20" y1="9" x2="23" y2="9"></line>
    <line x1="20" y1="15" x2="23" y2="15"></line>
    <line x1="1" y1="9" x2="4" y2="9"></line>
    <line x1="1" y1="15" x2="4" y2="15"></line>
  </svg>
);

const Smartphone = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
    <line x1="12" y1="18" x2="12.01" y2="18"></line>
  </svg>
);

const CheckCircle = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const FileText = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const Download = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const ArrowRight = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const Sun = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="3" y2="12"></line>
    <line x1="21" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.07" x2="5.64" y2="17.66"></line>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
  </svg>
);

const Moon = ({ size = 24, className = "" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
);

const SKILLS = [
  { name: 'HTML', category: 'Frontend', level: 95 },
  { name: 'CSS', category: 'Frontend', level: 90 },
  { name: 'JavaScript', category: 'Frontend', level: 92 },
  { name: 'React.js', category: 'Frontend', level: 88 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 95 },
  { name: 'Bootstrap', category: 'Frontend', level: 85 },
  { name: 'Node.js', category: 'Backend', level: 85 },
  { name: 'Express.js', category: 'Backend', level: 82 },
  { name: 'MongoDB', category: 'Backend', level: 80 },
  { name: 'Git & GitHub', category: 'Tools', level: 88 }
];

const PROJECTS = [
  {
    id: 1,
    title: 'Clothes Website',
    description: 'A modern online shopping application with a full shopping cart, responsive layouts, user profiles, and full MERN Stack integration.',
    tech: ['React.js', 'Node.js', 'Tailwind CSS'],
    category: 'Frontend',
    link: 'https://website-clothes-six.vercel.app/',
    github: 'https://github.com/areebayosuf50-boop',
    badge: 'Clothes'
  },
  {
    id: 2,
    title: 'jewellery-website',
    description: 'A fully responsive and interactive personal web space designed with smooth scrolls, custom themed layouts, and engaging component designs.',
    tech: ['React.js', 'Tailwind CSS', 'Lucide Icons'],
    category: 'Frontend',
    link: 'https://jewellery-website-orpin.vercel.app/',
    github: 'https://github.com/areebayosuf50-boop',
    badge: 'New'
  },
  {
    id: 3,
    title: 'News Website',
    description: 'A productivity application featuring full CRUD functionalities, intuitive task lists, calendar alignments, and categorization tagging systems.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'CSS Grid'],
    category: 'Frontend',
    link: 'https://news-website-three-jet.vercel.app/',
    github: 'https://github.com/areebayosuf50-boop',
    badge: 'Popular'
  },
  {
    id: 4,
    title: 'modern-website',
    description: 'A secure registration and dynamic login system with JWT verification mechanics, custom password strength checkers, and route guards.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JSON Web Tokens', 'React'],
    category: 'Backend Developer',
    link: 'https://modern-website-lilac-omega.vercel.app/',
    github: 'https://github.com/areebayosuf50-boop',
    badge: 'Modern Website '
  },

   {
  id: 5,
  title: 'Vedio Editor',
  description:
    'A video editing showcase featuring cinematic cuts, smooth transitions, color grading, sound design, and visual storytelling.',
  tech: ['Adobe Premiere Pro','CapCut'],
  category: 'Video Editing',
  link: 'https://youtu.be/rP7DcNr_lKU',
  github: 'https://github.com/areebayosuf50-boop',
  badge: 'Creative'
},

 {
   id: 6,
   title: 'e-commerce-website',
   description: 'A backend-powered e-commerce website built using Node.js, MongoDB, and Github. This project includes Rest API development, database management using Mongoose, and environment configurstion with dotenv.', 
   tech: ['Node.js', 'MongoDB', 'Mongoose', 'Rest API', 'dotenv', 'Github'],
   category: 'Backend',
   link: 'https://e-commerce-website-phi-wheat.vercel.app/',
   github: 'https://githib.com/areebayousaf50-boop',
   badge: 'backend website'
 }
];

const SERVICES = [
  {
    id: 1,
    title: 'Frontend Development',
    description: 'Creating high-fidelity, interactive user interfaces with optimized render speeds and modular, maintainable modern codebases.',
    icon: Code,
    color: 'from-blue-500 to-indigo-500'
  },

  {
    id: 2,
    title: 'Backend Development',
    description: 'Building robust, secure server structures, RESTful APIs, and efficient database architectures that scale smoothly as loads increase.',
    icon: Server,
    color: 'from-purple-500 to-indigo-500'
  },

  {
    id: 3,
    title: 'Full Stack Web Development',
    description: 'Full cycle product development from schema mapping and server integration up to pristine visual alignments and client assets distribution.',
    icon: Cpu,
    color: 'from-pink-500 to-purple-500'
  },

  {
    id: 4,
    title: 'UI/UX Design',
    description: 'Applying absolute mobile-first visual heuristics to craft designs that adapt flawlessly across smartphones, tables, notebooks, and huge monitors.',
    icon: Smartphone,
    color: 'from-blue-500 to-purple-500'
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Form handling state
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  // Section references for scroll spying
  const sectionRefs = {
    hero: useRef(null),
    about: useRef(null),
    skills: useRef(null),
    projects: useRef(null),
    services: useRef(null),
    contact: useRef(null),
  };

  useEffect(() => {
    const handleScroll = () => {
      // Calculate Scroll Progress Line
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.pageYOffset / totalScroll) * 100);
      }

      // Dynamic Back To Top trigger
      if (window.pageYOffset > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Scroll Spy Implementation
      const scrollPos = window.pageYOffset + 200;
      Object.entries(sectionRefs).forEach(([section, ref]) => {
        if (ref.current) {
          const element = ref.current;
          const { offsetTop, offsetHeight } = element;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    const targetElement = sectionRefs[sectionId]?.current;
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80, // Adjust offset for sticky header
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  // Handle CV Download
  const handleDownloadCV = () => {
    const resumeContent = `AREEBA YOUSAF - FULL STACK WEB DEVELOPER\nEmail: areebayosuf50@gmail.com\nGitHub: https://github.com/areebayosuf50-boop\nSkills: HTML, CSS, JavaScript, React.js, Tailwind, Node.js, Express, MongoDB\n\nExperience:\n- Built robust MERN stack applications and responsive web systems.\n- Developed modern interactive interfaces using React and Tailwind CSS.`;
    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Areeba_Yousaf_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Simulated email delivery system
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setFormLoading(true);
    setTimeout(() => {
      setFormLoading(false);
      setFormSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFormSuccess(false), 5000);
    }, 1500);
  };

  const filteredProjects = selectedCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(proj => proj.category === selectedCategory);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-black text-slate-100 selection:bg-purple-600 selection:text-white' 
        : 'bg-slate-100 text-slate-900 selection:bg-blue-500 selection:text-white'
    }`}>
      
      {/* Top Scroll Progress Indicator */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Sticky Header */}
      <header className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b backdrop-blur-md ${
        isDarkMode 
          ? 'bg-black/90 border-slate-900/80' 
          : 'bg-white/90 border-slate-200 shadow-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <button 
            onClick={() => scrollToSection('hero')} 
            className="flex items-center space-x-2 focus:outline-none group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-purple-500/20 transform group-hover:scale-105 transition-transform">
              AY
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
              Areeba Yousaf
            </span>
          </button>

          {/* Desktop Navigation Link Cluster */}
          <nav className="hidden md:flex items-center space-x-8">
            {['About', 'Skills', 'Projects', 'Services', 'Contact'].map((item) => {
              const secId = item.toLowerCase();
              const isSelected = activeSection === secId;
              return (
                <button
                  key={item}
                  onClick={() => scrollToSection(secId)}
                  className={`text-sm font-semibold tracking-wide transition-colors relative py-2 ${
                    isSelected 
                      ? 'text-purple-400 font-bold' 
                      : isDarkMode ? 'text-slate-300 hover:text-purple-400' : 'text-slate-600 hover:text-purple-600'
                  }`}
                >
                  {item}
                  {isSelected && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Utility Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2.5 rounded-xl border transition-all ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-yellow-400 hover:bg-slate-800' 
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
              }`}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={handleDownloadCV}
              className={`flex items-center space-x-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl border transition-all ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-purple-500/50' 
                  : 'bg-white border-slate-200 text-slate-700 hover:border-purple-500 shadow-sm'
              }`}
            >
              <Download size={14} className="text-purple-500" />
              <span>Resume</span>
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Contact Me
            </button>
          </div>

          {/* Mobile Utility Buttons */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-yellow-400' : 'bg-white border-slate-200 text-slate-800'}`}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${isDarkMode ? 'hover:bg-slate-900 text-slate-100' : 'hover:bg-slate-200 text-slate-800'}`}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>

        {/* Mobile Full Screen Menu Drawer */}
        <div className={`md:hidden absolute top-20 left-0 w-full transition-all duration-300 ease-in-out origin-top ${
          mobileMenuOpen ? 'scale-y-100 opacity-100 h-screen visible' : 'scale-y-0 opacity-0 h-0 invisible pointer-events-none'
        } ${isDarkMode ? 'bg-black border-b border-slate-900' : 'bg-white border-b border-slate-200'}`}>
          <div className="px-4 py-6 space-y-4 flex flex-col items-center">
            {['About', 'Skills', 'Projects', 'Services', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`w-full text-center py-3 text-lg font-medium rounded-xl ${isDarkMode ? 'text-slate-200 hover:bg-slate-900' : 'text-slate-800 hover:bg-slate-100'}`}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl text-center shadow-md shadow-blue-500/10"
            >
              Inquire Project
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        ref={sectionRefs.hero}
        id="hero"
        className={`relative pt-32 pb-24 md:pt-44 md:pb-36 overflow-hidden flex items-center justify-center min-h-[90vh] ${
          isDarkMode ? 'bg-black' : 'bg-slate-100'
        }`}
      >
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
        <div className={`absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] ${isDarkMode ? 'opacity-60' : 'opacity-20'}`} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full text-purple-400 text-xs sm:text-sm font-semibold mb-8 animate-bounce">
            <Sparkles size={14} className="text-purple-500" />
            <span>Available for Full-time Opportunities & Projects</span>
          </div>

          <div className="relative w-36 h-36 sm:w-44 sm:h-44 mx-auto mb-8 rounded-full p-1.5 bg-gradient-to-tr from-blue-600 via-pink-500 to-purple-600 shadow-xl shadow-blue-500/10 transform hover:scale-105 transition-transform duration-300">
            <div className={`w-full h-full rounded-full flex items-center justify-center relative overflow-hidden group ${
              isDarkMode ? 'bg-black' : 'bg-white'
            }`}>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 to-purple-600/15 transition-all duration-300" />
              <span className="text-4xl sm:text-5xl font-extrabold tracking-widest bg-gradient-to-br from-blue-500 to-purple-500 bg-clip-text text-transparent">
                AY
              </span>
            </div>
          </div>

          <h1 className={`text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            <span>I'm Areeba Yousaf</span>
          </h1>
          
          <h2 className="text-2xl sm:text-3.5xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent mb-6">
            Full Stack Web Developer
          </h2>

          <p className={`max-w-2xl mx-auto text-base sm:text-xl mb-10 leading-relaxed font-normal ${
            isDarkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            I build modern, responsive, and user-friendly web applications using <span className="font-semibold text-blue-500">HTML</span>, <span className="font-semibold text-indigo-500">CSS</span>, <span className="font-semibold text-purple-500">JavaScript</span>, <span className="font-semibold text-blue-400">React</span>, <span className="font-semibold text-purple-400">Node.js</span>, <span className="font-semibold text-blue-400">Express.js</span>, and <span className="font-semibold text-purple-500">MongoDB</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-purple-500/10 hover:shadow-xl hover:shadow-purple-500/20 transform hover:-translate-y-0.5 transition-all"
            >
              <span>View Projects</span>
              <ArrowRight size={18} />
            </button>
            
            <button
              onClick={handleDownloadCV}
              className={`w-full sm:w-auto flex items-center justify-center space-x-2 font-semibold px-8 py-4 rounded-xl transition-all border ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800' 
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50 shadow-sm'
              }`}
            >
              <Download size={18} className="text-purple-500" />
              <span>Download CV</span>
            </button>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section 
        ref={sectionRefs.about}
        id="about"
        className={`py-20 border-t ${isDarkMode ? 'border-slate-900 bg-black' : 'border-slate-200 bg-slate-50'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>About Me</h2>
            <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 opacity-20 blur-lg" />
              <div className={`relative rounded-2xl p-8 shadow-xl border ${
                isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isDarkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-600'
                  }`}>
                    <Terminal size={22} />
                  </div>
                  <div>
                    <h3 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Areeba Yousaf</h3>
                    <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Web Architect & Solutions Developer</p>
                  </div>
                </div>

                <div className={`space-y-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <div className="flex items-start space-x-3 text-sm">
                    <CheckCircle className="text-green-500 mt-0.5 shrink-0" size={16} />
                    <span>Expertise mapping frontend components with server pipelines.</span>
                  </div>
                  <div className="flex items-start space-x-3 text-sm">
                    <CheckCircle className="text-green-500 mt-0.5 shrink-0" size={16} />
                    <span>Pragmatic focus on cleaner state, responsiveness, and speed.</span>
                  </div>
                  <div className="flex items-start space-x-3 text-sm">
                    <CheckCircle className="text-green-500 mt-0.5 shrink-0" size={16} />
                    <span>Excellent project layout setups from wireframes to servers.</span>
                  </div>
                </div>

                <div className={`grid grid-cols-2 gap-4 mt-8 pt-6 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                  <div>
                    <span className="block text-2xl font-black text-purple-500">100%</span>
                    <span className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Deliverable Commit</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black text-purple-500">MERN</span>
                    <span className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Primary Core Tech</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Passionate about engineering reliable, modern, and high-quality web applications.
              </h3>
              
              <p className={`leading-relaxed text-lg ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                I am a passionate Full Stack Web Developer with experience in frontend and backend development. I enjoy creating clean, scalable, and professional web applications.
              </p>

              <p className={`leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Working with complex modern layouts and web parameters has sharpened my skills across both aspects of development. From managing complex database relations to optimizing visual feedback loops for high conversion rates, I focus on delivering products that meet business benchmarks and user expectations.
              </p>

              <div className="flex items-center space-x-4 pt-4">
                <button
                  onClick={handleDownloadCV}
                  className={`inline-flex items-center space-x-2 font-bold px-6 py-3 rounded-xl border transition-colors ${
                    isDarkMode 
                      ? 'bg-purple-900/40 border-purple-500/30 text-purple-300 hover:bg-purple-900/60' 
                      : 'bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100'
                  }`}
                >
                  <FileText size={18} />
                  <span>Download Full CV</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Skills Section */}
      <section 
        ref={sectionRefs.skills}
        id="skills"
        className={`py-20 border-t ${isDarkMode ? 'bg-black border-slate-900' : 'bg-slate-100 border-slate-200'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Core Competencies</h2>
            <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mt-4 rounded-full" />
            <p className={`mt-4 max-w-xl mx-auto ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              My technology toolkit containing the key frameworks, syntaxes, databases, and deployment pipelines I interact with.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            <div className={`p-8 rounded-2xl border shadow-lg ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center space-x-3 mb-6">
                <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                  <Code size={24} />
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Frontend Development</h3>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Client-side rendering & user experiences</p>
                </div>
              </div>

              <div className="space-y-5">
                {SKILLS.filter(s => s.category === 'Frontend').map((skill, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className={`flex justify-between text-sm font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      <span>{skill.name}</span>
                      <span className="text-purple-500">{skill.level}%</span>
                    </div>
                    <div className={`h-2 w-full rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                      <div 
                        className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`p-8 rounded-2xl border shadow-lg ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center space-x-3 mb-6">
                <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-purple-900/30 text-purple-400' : 'bg-purple-100 text-purple-600'}`}>
                  <Server size={24} />
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Backend & Databases</h3>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Server architectures & data management</p>
                </div>
              </div>

              <div className="space-y-5">
                {SKILLS.filter(s => s.category === 'Backend' || s.category === 'Tools').map((skill, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className={`flex justify-between text-sm font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      <span>{skill.name}</span>
                      <span className="text-purple-500">{skill.level}%</span>
                    </div>
                    <div className={`h-2 w-full rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                      <div 
                        className="h-full bg-gradient-to-r from-purple-600 to-pink-500 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Projects Section */}
      <section 
        ref={sectionRefs.projects}
        id="projects"
        className={`py-20 border-t ${isDarkMode ? 'border-slate-900 bg-black' : 'border-slate-200 bg-slate-50'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Featured Projects</h2>
            <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mt-4 rounded-full" />
            <p className={`mt-4 max-w-xl mx-auto ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Explore some of my recent web development projects built with React, Node, and Tailwind.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
            {['All', 'Full Stack', 'Frontend', 'Security'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  selectedCategory === cat 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-purple-500/10' 
                    : isDarkMode 
                      ? 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700' 
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <div 
                key={project.id}
                className={`group border rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-purple-500/50 transition-all duration-300 ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-purple-900/30 text-purple-400 rounded-full">
                      {project.badge}
                    </span>
                    
                    <div className="flex items-center space-x-3">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={`p-2 transition-colors ${isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
                        title="GitHub Repository"
                      >
                        <Github size={20} />
                      </a>
                    </div>
                  </div>

                  <h3 className={`text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {project.title}
                  </h3>

                  <p className={`text-sm mb-6 leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className={`text-xs px-2.5 py-1 rounded-md font-medium ${
                        isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className={`pt-4 border-t flex items-center justify-between ${
                    isDarkMode ? 'border-slate-800' : 'border-slate-100'
                  }`}>
                    <a 
                      href={project.github}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-sm font-bold text-purple-500 hover:underline"
                    >
                      <span>Source Code</span>
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Services Section */}
      <section 
        ref={sectionRefs.services}
        id="services"
        className={`py-20 border-t ${isDarkMode ? 'bg-black border-slate-900' : 'bg-slate-100 border-slate-200'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Services I Offer</h2>
            <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mt-4 rounded-full" />
            <p className={`mt-4 max-w-xl mx-auto ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Professional web development solutions tailored to bring your ideas to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((srv) => {
              const IconComp = srv.icon;
              return (
                <div 
                  key={srv.id}
                  className={`p-8 rounded-2xl border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group ${
                    isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${srv.color} flex items-center justify-center text-white mb-6 shadow-lg transform group-hover:scale-110 transition-transform`}>
                      <IconComp size={28} />
                    </div>
                    
                    <h3 className={`text-lg font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{srv.title}</h3>
                    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {srv.description}
                    </p>
                  </div>

                  <div className={`mt-8 pt-4 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                    <button
                      onClick={() => scrollToSection('contact')}
                      className="text-xs font-bold uppercase tracking-wider text-purple-500 flex items-center space-x-1 group-hover:underline"
                    >
                      <span>Inquire Now</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section 
        ref={sectionRefs.contact}
        id="contact"
        className={`py-20 border-t ${isDarkMode ? 'border-slate-900 bg-black' : 'border-slate-200 bg-slate-50'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Get In Touch</h2>
            <div className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mt-4 rounded-full" />
            <p className={`mt-4 max-w-xl mx-auto ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Have a project in mind or want to discuss potential full-time opportunities? Drop me a message!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            <div className="space-y-6">
              <div className={`p-8 rounded-2xl border shadow-sm space-y-6 ${
                isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
              }`}>
                <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Contact Details</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      isDarkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-600'
                    }`}>
                      <Mail size={20} />
                    </div>
                    <div>
                      <span className={`block text-xs uppercase font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Email</span>
                      <a href="mailto:areebayosuf50@gmail.com" className="font-medium text-sm hover:underline">areebayosuf50@gmail.com</a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      isDarkMode ? 'bg-purple-900/30 text-purple-400' : 'bg-purple-100 text-purple-600'
                    }`}>
                      <Github size={20} />
                    </div>
                    <div>
                      <span className={`block text-xs uppercase font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>GitHub</span>
                      <a href="https://github.com/areebayosuf50-boop" target="_blank" rel="noopener noreferrer" className="font-medium text-sm hover:underline">areebayosuf50-boop</a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      isDarkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-600'
                    }`}>
                      <Linkedin size={20} />
                    </div>
                    <div>
                      <span className={`block text-xs uppercase font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>LinkedIn</span>
                      <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="font-medium text-sm hover:underline">Areeba Yousaf</a>
                    </div>
                  </div>
                </div>

                <div className={`pt-6 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                  <button
                    onClick={handleDownloadCV}
                    className={`w-full py-3 border font-semibold rounded-xl text-sm flex items-center justify-center space-x-2 transition-colors ${
                      isDarkMode 
                        ? 'bg-purple-900/30 border-purple-500/30 text-purple-300 hover:bg-purple-900/50' 
                        : 'bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100'
                    }`}
                  >
                    <Download size={16} />
                    <span>Download CV Resume</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className={`p-8 sm:p-10 rounded-2xl border shadow-xl relative ${
                isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                
                {formSuccess && (
                  <div className="absolute inset-x-0 top-0 bg-emerald-600 text-white p-4 rounded-t-2xl flex items-center justify-center space-x-2 animate-fadeIn">
                    <CheckCircle size={20} />
                    <span className="font-semibold text-sm">Message sent successfully! I will get back to you soon.</span>
                  </div>
                )}

                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Your Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className={`w-full px-4 py-3.5 rounded-xl border focus:outline-none focus:border-purple-500 transition-colors text-sm ${
                          isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Your Email</label>
                      <input 
                        type="email" 
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className={`w-full px-4 py-3.5 rounded-xl border focus:outline-none focus:border-purple-500 transition-colors text-sm ${
                          isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Subject</label>
                    <input 
                      type="text" 
                      placeholder="Project Inquiry / Job Opportunity"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className={`w-full px-4 py-3.5 rounded-xl border focus:outline-none focus:border-purple-500 transition-colors text-sm ${
                        isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Message</label>
                    <textarea 
                      rows={5}
                      required
                      placeholder="Write your message here..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className={`w-full px-4 py-3.5 rounded-xl border focus:outline-none focus:border-purple-500 transition-colors text-sm resize-none ${
                        isDarkMode ? 'bg-black border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-purple-500/10 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5 disabled:opacity-50"
                  >
                    {formLoading ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t ${
        isDarkMode ? 'bg-black border-slate-900 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
              AY
            </div>
            <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Areeba Yousaf</span>
          </div>

          <p className="text-sm">
            © {new Date().getFullYear()} Areeba Yousaf. All rights reserved. Built with React & Tailwind CSS.
          </p>

          <div className="flex items-center space-x-4">
            <button 
              onClick={handleDownloadCV}
              className="text-xs font-semibold text-purple-500 hover:underline flex items-center space-x-1"
            >
              <Download size={14} />
              <span>Download CV</span>
            </button>
          </div>

        </div>
      </footer>

      {/* Back to top floating button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 p-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-500/20 hover:scale-110 transition-transform z-30"
          title="Back to top"
        >
          <ChevronUp size={20} />
        </button>
      )}

    </div>
  );
}