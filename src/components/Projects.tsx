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
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real-world applications showcasing technical expertise and problem-solving abilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="overflow-hidden hover:shadow-[var(--shadow-hover)] transition-all hover:scale-[1.02] group"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={`${project.name} screenshot`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-background/90">
                    {project.type}
                  </Badge>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {project.name}
                  <ExternalLink className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="border-accent/50">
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
