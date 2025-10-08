import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";
import profileImage from "@/assets/profile.jpg";

const Hero = () => {
  return (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16" data-aos="fade-up">
      <div 
        className="absolute inset-0 opacity-10"
        style={{ background: 'var(--gradient-hero)' }}
      />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-left animate-fade-in w-full" data-aos="fade-right" data-aos-delay="80">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6">
              <span className="block text-foreground mb-2">Guganeshan Thenugan</span>
              <span className="text-gradient">Tech Enthusiast & Developer</span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto lg:mx-0">
              Harnessing technology to build real-world solutions and drive innovation.
            </p>
            
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start mb-6 sm:mb-8">
              <Button variant="hero" size="lg" asChild className="w-full sm:w-auto">
                <a href="#contact">Get In Touch</a>
              </Button>
              <Button variant="hero-outline" size="lg" asChild className="w-full sm:w-auto">
                <a href="#projects">View My Work</a>
              </Button>
            </div>
            
            <div className="flex gap-3 sm:gap-4 justify-center lg:justify-start">
              <a 
                href="mailto:nesanthenu@gmail.com" 
                className="p-2.5 sm:p-3 rounded-full border border-border hover:bg-accent hover:text-accent-foreground transition-all hover:scale-110"
                aria-label="Email"
              >
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a 
                href="https://github.com/guganeshanthenugan" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 rounded-full border border-border hover:bg-accent hover:text-accent-foreground transition-all hover:scale-110"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a 
                href="https://linkedin.com/in/guganeshanthenugan" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 rounded-full border border-border hover:bg-accent hover:text-accent-foreground transition-all hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a 
                href="https://twitter.com/guganeshanthen" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 rounded-full border border-border hover:bg-accent hover:text-accent-foreground transition-all hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>
          
          <div className="flex-1 flex justify-center lg:justify-end animate-slide-up w-full mt-8 lg:mt-0" data-aos="zoom-in" data-aos-delay="160">
            <div className="relative">
              <div 
                className="absolute inset-0 rounded-full blur-3xl opacity-30"
                style={{ background: 'var(--gradient-hero)' }}
              />
              <img 
                src={profileImage} 
                alt="Guganeshan Thenugan - Software Developer" 
                className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full object-cover shadow-[var(--shadow-elegant)] border-4 border-accent/20"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
