import { Github, Linkedin, Heart } from "lucide-react";

const Footer = () => {
  return (
  <footer className="py-8 sm:py-10 lg:py-12" style={{ backgroundColor: '#5a9fd1', color: 'white' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="text-center md:text-left">
            <p className="flex items-center gap-2 justify-center md:justify-start text-xs sm:text-sm">
              © 2025 BIJON.
            </p>
          </div>
          
          <div className="flex gap-3 sm:gap-4">
            <a 
              href="https://github.com/Thenugan15" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover-scale"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/guganesan-thenugan-44145835b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover-scale"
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
