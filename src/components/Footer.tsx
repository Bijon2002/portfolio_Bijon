import { Github, Linkedin, Heart } from "lucide-react";

const Footer = () => {
  return (
  <footer className="bg-primary text-primary-foreground py-8 sm:py-10 lg:py-12" data-aos="fade-up" data-aos-delay="80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="text-center md:text-left">
            <p className="flex items-center gap-2 justify-center md:justify-start text-xs sm:text-sm">
              © 2025 Guganeshan Thenugan. Made with <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" /> using React & TypeScript
            </p>
          </div>
          
          <div className="flex gap-3 sm:gap-4">
            <a 
              href="https://github.com/guganeshanthenugan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2.5 sm:p-3 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all hover:scale-110"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a 
              href="https://linkedin.com/in/guganeshanthenugan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2.5 sm:p-3 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
