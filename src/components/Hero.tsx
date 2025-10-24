import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin } from "lucide-react";
import profileImage from "@/assets/profile.jpg";

// Tech stack logos with 3D effect - Famous programming languages and new technologies
const techLogos = [
  { 
    label: "React", 
    svg: (
      <svg viewBox="0 0 256 256" className="w-14 h-14 md:w-20 md:h-20">
        <defs>
          <linearGradient id="reactGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor:'#61DAFB',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#4FA8C5',stopOpacity:1}} />
          </linearGradient>
        </defs>
        <circle cx="128" cy="128" r="18" fill="url(#reactGrad)"/>
        <ellipse cx="128" cy="128" rx="80" ry="35" fill="none" stroke="url(#reactGrad)" strokeWidth="8"/>
        <ellipse cx="128" cy="128" rx="80" ry="35" fill="none" stroke="url(#reactGrad)" strokeWidth="8" transform="rotate(60 128 128)"/>
        <ellipse cx="128" cy="128" rx="80" ry="35" fill="none" stroke="url(#reactGrad)" strokeWidth="8" transform="rotate(120 128 128)"/>
      </svg>
    ),
    delay: "0s",
    position: { top: '10%', left: '20%' } 
  },
  { 
    label: "Python", 
    svg: (
      <svg viewBox="0 0 256 256" className="w-14 h-14 md:w-20 md:h-20">
        <defs>
          <linearGradient id="pyBlue" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{stopColor:'#5A9FD4',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#306998',stopOpacity:1}} />
          </linearGradient>
          <linearGradient id="pyYellow" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" style={{stopColor:'#FFD43B',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#FFE873',stopOpacity:1}} />
          </linearGradient>
        </defs>
        <path d="M100 40h56c22 0 40 18 40 40v40h-60v8h80c22 0 40 18 40 40v8c0 22-18 40-40 40h-56c-22 0-40-18-40-40v-40h60v-8h-80c-22 0-40-18-40-40v-8c0-22 18-40 40-40z" fill="url(#pyBlue)" opacity="0.9"/>
        <path d="M100 40h56c22 0 40 18 40 40v40h-60v8" fill="url(#pyYellow)" opacity="0.8"/>
        <circle cx="110" cy="70" r="8" fill="#FFF"/>
        <circle cx="146" cy="186" r="8" fill="#FFF"/>
      </svg>
    ),
    delay: "2s",
    position: { top: '80%', left: '30%' } 
  },
  { 
    label: "JavaScript", 
    svg: (
      <svg viewBox="0 0 256 256" className="w-14 h-14 md:w-20 md:h-20">
        <defs>
          <linearGradient id="jsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor:'#F7DF1E',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#E8B600',stopOpacity:1}} />
          </linearGradient>
        </defs>
        <rect x="40" y="40" width="176" height="176" rx="15" fill="url(#jsGrad)"/>
        <text x="128" y="170" fontFamily="Arial, sans-serif" fontSize="120" fontWeight="bold" fill="#000" textAnchor="middle">JS</text>
      </svg>
    ),
    delay: "4s",
    position: { top: '50%', left: '80%' } 
  },
  { 
    label: "TypeScript", 
    svg: (
      <svg viewBox="0 0 256 256" className="w-14 h-14 md:w-20 md:h-20">
        <defs>
          <linearGradient id="tsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor:'#3178C6',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#235A97',stopOpacity:1}} />
          </linearGradient>
        </defs>
        <rect x="40" y="40" width="176" height="176" rx="15" fill="url(#tsGrad)"/>
        <text x="128" y="170" fontFamily="Arial, sans-serif" fontSize="110" fontWeight="bold" fill="#FFF" textAnchor="middle">TS</text>
      </svg>
    ),
    delay: "6s",
    position: { top: '20%', left: '70%' } 
  },
  { 
    label: "Node.js", 
    svg: (
      <svg viewBox="0 0 256 256" className="w-14 h-14 md:w-20 md:h-20">
        <defs>
          <linearGradient id="nodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor:'#8CC84B',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#6FAF38',stopOpacity:1}} />
          </linearGradient>
        </defs>
        <path d="M128 30l90 52v104l-90 52-90-52V82z" fill="url(#nodeGrad)"/>
        <path d="M128 50l70 40v80l-70 40-70-40v-80z" fill="#303030" opacity="0.8"/>
        <circle cx="128" cy="128" r="25" fill="#8CC84B"/>
      </svg>
    ),
    delay: "8s",
    position: { top: '90%', left: '50%' } 
  },
  { 
    label: "Docker", 
    svg: (
      <svg viewBox="0 0 256 256" className="w-14 h-14 md:w-20 md:h-20">
        <defs>
          <linearGradient id="dockerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor:'#2496ED',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#1D7FBD',stopOpacity:1}} />
          </linearGradient>
        </defs>
        <rect x="60" y="100" width="25" height="25" fill="url(#dockerGrad)" rx="3"/>
        <rect x="90" y="100" width="25" height="25" fill="url(#dockerGrad)" rx="3"/>
        <rect x="120" y="100" width="25" height="25" fill="url(#dockerGrad)" rx="3"/>
        <rect x="90" y="70" width="25" height="25" fill="url(#dockerGrad)" rx="3"/>
        <rect x="120" y="70" width="25" height="25" fill="url(#dockerGrad)" rx="3"/>
        <path d="M50 130h156c15 0 25 10 25 25v0c0 8-8 15-18 15H50z" fill="url(#dockerGrad)"/>
      </svg>
    ),
    delay: "10s",
    position: { top: '30%', left: '10%' } 
  },
  { 
    label: "Git", 
    svg: (
      <svg viewBox="0 0 256 256" className="w-14 h-14 md:w-20 md:h-20">
        <defs>
          <linearGradient id="gitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor:'#F05032',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#C73C1E',stopOpacity:1}} />
          </linearGradient>
        </defs>
        <path d="M237 119L137 19c-6-6-16-6-22 0L19 115c-6 6-6 16 0 22l100 100c6 6 16 6 22 0l96-96c6-6 6-16 0-22z" fill="url(#gitGrad)"/>
        <circle cx="100" cy="128" r="18" fill="#FFF"/>
        <circle cx="156" cy="128" r="18" fill="#FFF"/>
        <line x1="118" y1="128" x2="138" y2="128" stroke="#FFF" strokeWidth="12" strokeLinecap="round"/>
      </svg>
    ),
    delay: "12s",
    position: { top: '70%', left: '90%' } 
  },
  { 
    label: "MongoDB", 
    svg: (
      <svg viewBox="0 0 256 256" className="w-14 h-14 md:w-20 md:h-20">
        <defs>
          <linearGradient id="mongoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor:'#47A248',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#3C8B3C',stopOpacity:1}} />
          </linearGradient>
        </defs>
        <path d="M128 20c-20 30-35 60-35 90 0 40 15 75 35 95 20-20 35-55 35-95 0-30-15-60-35-90z" fill="url(#mongoGrad)"/>
        <ellipse cx="128" cy="110" rx="28" ry="50" fill="#3C8B3C" opacity="0.6"/>
        <path d="M128 205v31" stroke="#3C8B3C" strokeWidth="8" strokeLinecap="round"/>
      </svg>
    ),
    delay: "14s",
    position: { top: '5%', left: '50%' } 
  },
  { 
    label: "AWS", 
    svg: (
      <svg viewBox="0 0 256 256" className="w-14 h-14 md:w-20 md:h-20">
        <defs>
          <linearGradient id="awsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor:'#FF9900',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#EC7211',stopOpacity:1}} />
          </linearGradient>
        </defs>
        <path d="M80 140c0-15 10-25 25-25s25 10 25 25-10 25-25 25-25-10-25-25zm76 0c0-15 10-25 25-25s25 10 25 25-10 25-25 25-25-10-25-25z" fill="url(#awsGrad)"/>
        <path d="M50 180c0-8 90-15 128-15s78 7 78 15-40 15-78 15-128-7-128-15z" fill="url(#awsGrad)" opacity="0.8"/>
        <text x="128" y="95" fontFamily="Arial, sans-serif" fontSize="42" fontWeight="bold" fill="url(#awsGrad)" textAnchor="middle">AWS</text>
      </svg>
    ),
    delay: "16s",
    position: { top: '60%', left: '5%' } 
  },
  { 
    label: "Kubernetes", 
    svg: (
      <svg viewBox="0 0 256 256" className="w-14 h-14 md:w-20 md:h-20">
        <defs>
          <linearGradient id="k8sGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor:'#326CE5',stopOpacity:1}} />
            <stop offset="100%" style={{stopColor:'#2651B8',stopOpacity:1}} />
          </linearGradient>
        </defs>
        <path d="M128 30l90 52v104l-90 52-90-52V82z" fill="url(#k8sGrad)"/>
        <circle cx="128" cy="128" r="35" fill="#FFF"/>
        <path d="M128 95v66M95 128h66M105 105l46 46M151 105l-46 46" stroke="url(#k8sGrad)" strokeWidth="6" strokeLinecap="round"/>
      </svg>
    ),
    delay: "18s",
    position: { top: '40%', left: '60%' } 
  },
];

// No random positioning needed - all start from center profile
const Hero = () => {
  return (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16" data-aos="fade-up" style={{ background: 'linear-gradient(180deg, #1e3a8a 0%, #2563eb 50%, #3b82f6 100%)' }}>
      
      {/* Animated Sea Waves Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute bottom-0 w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" style={{ height: '40%' }}>
          <path fill="#60a5fa" fillOpacity="0.3" d="M0,96L48,112C96,128,192,160,288,165.3C384,171,480,149,576,128C672,107,768,85,864,90.7C960,96,1056,128,1152,133.3C1248,139,1344,117,1392,106.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
            <animate attributeName="d" dur="10s" repeatCount="indefinite" values="M0,96L48,112C96,128,192,160,288,165.3C384,171,480,149,576,128C672,107,768,85,864,90.7C960,96,1056,128,1152,133.3C1248,139,1344,117,1392,106.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;M0,128L48,133.3C96,139,192,149,288,138.7C384,128,480,96,576,90.7C672,85,768,107,864,122.7C960,139,1056,149,1152,138.7C1248,128,1344,96,1392,80L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;M0,96L48,112C96,128,192,160,288,165.3C384,171,480,149,576,128C672,107,768,85,864,90.7C960,96,1056,128,1152,133.3C1248,139,1344,117,1392,106.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"/>
          </path>
        </svg>
        <svg className="absolute bottom-0 w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" style={{ height: '35%' }}>
          <path fill="#93c5fd" fillOpacity="0.4" d="M0,192L48,197.3C96,203,192,213,288,208C384,203,480,181,576,165.3C672,149,768,139,864,149.3C960,160,1056,192,1152,197.3C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
            <animate attributeName="d" dur="8s" repeatCount="indefinite" values="M0,192L48,197.3C96,203,192,213,288,208C384,203,480,181,576,165.3C672,149,768,139,864,149.3C960,160,1056,192,1152,197.3C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;M0,160L48,154.7C96,149,192,139,288,144C384,149,480,171,576,181.3C672,192,768,192,864,181.3C960,171,1056,149,1152,138.7C1248,128,1344,128,1392,128L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;M0,192L48,197.3C96,203,192,213,288,208C384,203,480,181,576,165.3C672,149,768,139,864,149.3C960,160,1056,192,1152,197.3C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"/>
          </path>
        </svg>
        <svg className="absolute bottom-0 w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" style={{ height: '30%' }}>
          <path fill="#bfdbfe" fillOpacity="0.5" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,213.3C960,203,1056,181,1152,176C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
            <animate attributeName="d" dur="12s" repeatCount="indefinite" values="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,213.3C960,203,1056,181,1152,176C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;M0,256L48,245.3C96,235,192,213,288,213.3C384,213,480,235,576,234.7C672,235,768,213,864,202.7C960,192,1056,192,1152,202.7C1248,213,1344,235,1392,245.3L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,213.3C960,203,1056,181,1152,176C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"/>
          </path>
        </svg>
      </div>
      
      {/* Floating Tech Stack Logos on water */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {techLogos.map((tech, i) => (
          <div
            key={tech.label}
            className="tech-float-on-water absolute"
            style={{
              animationDelay: tech.delay,
              top: tech.position.top,
              left: tech.position.left,
            }}
            aria-label={tech.label}
          >
            <div className="filter drop-shadow-lg">
              {tech.svg}
            </div>
          </div>
        ))}
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-left animate-fade-in w-full" data-aos="fade-right" data-aos-delay="200">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4 md:mb-6 leading-tight">
              <span className="block text-white drop-shadow-lg mb-1" data-aos="fade-up" data-aos-delay="400" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>BIJON</span>
              <span className="text-white font-serif drop-shadow-lg text-xl sm:text-2xl md:text-3xl lg:text-3xl leading-tight" data-aos="fade-up" data-aos-delay="600" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Tech Enthusiast & Developer</span>
            </h1>
            
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto lg:mx-0 drop-shadow-md" 
               data-aos="fade-up" data-aos-delay="800" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
              Harnessing technology to build real-world solutions and drive innovation.
            </p>
            
            <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 md:gap-4 justify-center lg:justify-start mb-4 sm:mb-6 md:mb-8"
                 data-aos="fade-up" data-aos-delay="1000">
              <Button variant="hero" size="lg" asChild className="w-full sm:w-auto text-sm md:text-base shadow-lg hover:shadow-xl transition-all duration-300 bg-[#25258C] hover:bg-white text-white hover:text-[#25258C] border-[#25258C] hover:border-white hover-lift hover-glow" data-aos="zoom-in" data-aos-delay="1200">
                <a href="#contact">Get In Touch</a>
              </Button>
              <Button variant="hero-outline" size="lg" asChild className="w-full sm:w-auto text-sm md:text-base shadow-lg hover:shadow-xl transition-all duration-300 bg-[#25258C] hover:bg-white text-white hover:text-[#25258C] border-[#25258C] hover:border-white hover-lift hover-glow" data-aos="zoom-in" data-aos-delay="1400">
                <a href="#projects">View My Work</a>
              </Button>
              <Button variant="hero-outline" size="lg" asChild className="w-full sm:w-auto text-sm md:text-base shadow-lg hover:shadow-xl transition-all duration-300 bg-[#25258C] hover:bg-white text-white hover:text-[#25258C] border-[#25258C] hover:border-white hover-lift hover-glow" data-aos="zoom-in" data-aos-delay="1600">
                <a href="/cv.pdf" download>Download CV</a>
              </Button>
            </div>
            
            <div className="flex gap-2 sm:gap-3 md:gap-4 justify-center lg:justify-start" data-aos="fade-up" data-aos-delay="1600">
              <a 
                href="mailto:nesanthenu@gmail.com" 
                className="p-2 sm:p-2.5 md:p-3 rounded-full border border-white/30 hover:border-white/60 bg-white/10 hover:bg-white/20 text-white hover:text-white transition-all hover:scale-110 shadow-lg"
                aria-label="Email"
                data-aos="flip-left" data-aos-delay="1800"
              >
                <Mail className="w-4 h-4 sm:w-4 sm:h-4 md:w-5 md:h-5" />
              </a>
              <a 
                href="https://github.com/Thenugan15" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 sm:p-2.5 md:p-3 rounded-full border border-white/30 hover:border-white/60 bg-white/10 hover:bg-white/20 text-white hover:text-white transition-all hover:scale-110 shadow-lg"
                aria-label="GitHub"
                data-aos="flip-left" data-aos-delay="2000"
              >
                <Github className="w-4 h-4 sm:w-4 sm:h-4 md:w-5 md:h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/guganesan-thenugan-44145835b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 sm:p-2.5 md:p-3 rounded-full border border-white/30 hover:border-white/60 bg-white/10 hover:bg-white/20 text-white hover:text-white transition-all hover:scale-110 shadow-lg"
                aria-label="LinkedIn"
                data-aos="flip-left" data-aos-delay="2200"
              >
                <Linkedin className="w-4 h-4 sm:w-4 sm:h-4 md:w-5 md:h-5" />
              </a>
              {/* Twitter removed per request */}
            </div>
          </div>
          
          <div className="flex-1 flex justify-center lg:justify-end animate-slide-up w-full mt-8 lg:mt-0" data-aos="zoom-in" data-aos-delay="400">
            <div className="relative" data-aos="zoom-in" data-aos-delay="800">
              {/* Decorative filled rings behind the profile image */}
                {/* Outer dark blue circle (filled + glow) */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-full bg-[#1e3a8a] scale-[1.15] -z-10"
                  style={{ boxShadow: '0 0 25px rgba(30, 58, 138, 0.55), 0 0 60px rgba(30, 58, 138, 0.35)' }}
                />
                {/* Inner white circle (filled) */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-full bg-white scale-[1.12] -z-10"
                  style={{ boxShadow: '0 0 18px rgba(255, 255, 255, 0.35)' }}
                />

                <img 
                  src={profileImage} 
                  alt="BIJON - Software Developer" 
                  className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full object-cover shadow-[var(--shadow-elegant)]"
                  data-aos="zoom-in"
                  data-aos-delay="1200"
                />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
