import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import ecommerceImg from "@/assets/project-ecommerce.jpg";
import learnersImg from "@/assets/project-learners.jpg";
import androidImg from "@/assets/project-android.jpg";
import uiuxImg from "@/assets/project-uiux.jpg";

const projects = [
  {
    name: "RentTent - Boarding Management System",
    description: "A futuristic, all-in-one web platform that connects boarding seekers with trusted room providers and local food vendors. Designed with a premium, user-friendly interface.",
    type: "Lead Project",
    technologies: ["Laravel", "MySQL", "PHP", "Blade"],
    image: ecommerceImg,
    githubUrl: "https://github.com/Bijon2002/RentTent"
  },
  {
    name: "FastTrack Pro - Delivery Booking Tool",
    description: "Smart delivery booking tool built with Java, letting users book, track, and manage deliveries effortlessly with auto distance and time calculation. Offers clean dashboards and real-time tracking.",
    type: "Individual Project",
    technologies: ["Java", "PHP", "SQL", "PHP-mailer"],
    image: learnersImg,
    githubUrl: "https://github.com/Bijon2002/FastTrack"
  },
  {
    name: "Flagify - Interactive Android Quiz Game",
    description: "Interactive Android app built for the Human Computer Interaction (HCI) module assignment. A fun, fast-paced challenge that boosts geography skills with engaging gameplay.",
    type: "Academic Project",
    technologies: ["Java", "Android Studio", "XML"],
    image: androidImg,
    githubUrl: "https://github.com/Bijon2002/Flagify"
  },
  {
    name: "AI Study Helper",
    description: "AI-powered study helper that summarizes notes, explains concepts, and auto-generates quizzes from images. Built with modern AI integration for enhanced learning experience.",
    type: "AI Project",
    technologies: ["Python", "AI", "Machine Learning", "Image Processing"],
    image: uiuxImg,
    githubUrl: "https://github.com/Bijon2002/ai-study-helper"
  },
  {
    name: "Event Vibes - Event Management System",
    description: "Comprehensive event management system with booking, scheduling, and notification features. Includes admin panel and user portal with real-time updates.",
    type: "Full-Stack Project",
    technologies: ["HTML", "CSS", "JS", "PHP", "SQL", "PHP-mailer"],
    image: ecommerceImg,
    githubUrl: "https://github.com/Bijon2002/Event_vibe"
  },
  {
    name: "Attendance System",
    description: "Student attendance management app using C# (Windows Forms) for the front-end, PHP API as the backend, and MySQL database via XAMPP. Supports adding, updating, and tracking student attendance.",
    type: "Desktop Application",
    technologies: ["C#", "Windows Forms", "PHP", "MySQL", "XAMPP"],
    image: learnersImg,
    githubUrl: "https://github.com/Bijon2002/AttendanceSystem"
  }
];

const Projects = () => {
  return (
  <section id="projects" className="py-12 sm:py-16 lg:py-20 bg-secondary/30" data-aos="fade-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4" data-aos="fade-up" data-aos-delay="200">
            Featured <span className="text-gradient" data-aos="zoom-in" data-aos-delay="400">Projects</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4" data-aos="fade-up" data-aos-delay="600">
            Real-world applications showcasing technical expertise and problem-solving abilities
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-[var(--shadow-hover)] transition-all hover:scale-[1.02] group hover-lift hover-glow"
              data-aos="flip-up"
              data-aos-delay={400 + (index * 200)}
            >
              <div className="relative h-40 sm:h-48 overflow-hidden" data-aos="zoom-in" data-aos-delay={600 + (index * 200)}>
                <img 
                  src={project.image} 
                  alt={`${project.name} screenshot`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 sm:top-4 right-3 sm:right-4" data-aos="fade-left" data-aos-delay={800 + (index * 200)}>
                  <Badge variant="secondary" className="bg-background/90 text-xs sm:text-sm">
                    {project.type}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="p-4 sm:p-6" data-aos="fade-up" data-aos-delay={1000 + (index * 200)}>
                <CardTitle className="flex items-center justify-between text-base sm:text-lg">
                  <span className="pr-2">{project.name}</span>
                  <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">{project.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="p-4 sm:p-6 pt-0" data-aos="fade-up" data-aos-delay={1200 + (index * 200)}>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={tech} variant="outline" className="border-accent/50 text-xs" 
                           data-aos="flip-left" data-aos-delay={1400 + (index * 200) + (techIndex * 100)}>
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
