import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import ecommerceImg from "@/assets/project-ecommerce.jpg";
import learnersImg from "@/assets/project-learners.jpg";
import androidImg from "@/assets/project-android.jpg";
import uiuxImg from "@/assets/project-uiux.jpg";

const projects = [
  {
    name: "Online Fruit Basket E-Commerce",
    description: "A comprehensive full-stack project with front-end and back-end integration. Includes an admin panel, client portal, real-time validation, and responsive design.",
    type: "Individual Project",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: ecommerceImg,
  },
  {
    name: "LEARNERS OOP Java Swing",
    description: "Java Swing application with database integration for managing learning activities. Focused on object-oriented principles and GUI design.",
    type: "Group Project",
    technologies: ["Java Swing", "AWT", "JDBC", "SQL"],
    image: learnersImg,
  },
  {
    name: "Android AI-Powered Appointment App",
    description: "Mobile app for scheduling and notifications using Firebase and API integration. Features modern UI design and data security practices.",
    type: "Group Project",
    technologies: ["Java", "Firebase", "XML", "REST API"],
    image: androidImg,
  },
  {
    name: "UI/UX Design & Wireframes",
    description: "Low and high fidelity wireframe project emphasizing user-centered design, accessibility, and usability for real applications.",
    type: "Group Project",
    technologies: ["Figma", "Wireframe", "Prototype"],
    image: uiuxImg,
  },
];

const Projects = () => {
  return (
  <section id="projects" className="py-12 sm:py-16 lg:py-20 bg-secondary/30" data-aos="fade-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            Real-world applications showcasing technical expertise and problem-solving abilities
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-[var(--shadow-hover)] transition-all hover:scale-[1.02] group"
              data-aos="fade-up"
              data-aos-delay={index * 80}
            >
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={`${project.name} screenshot`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                  <Badge variant="secondary" className="bg-background/90 text-xs sm:text-sm">
                    {project.type}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center justify-between text-base sm:text-lg">
                  <span className="pr-2">{project.name}</span>
                  <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">{project.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="p-4 sm:p-6 pt-0">
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="border-accent/50 text-xs">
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
