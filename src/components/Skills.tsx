import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Globe, Wrench, Languages } from "lucide-react";
import skillsImage from "@/assets/skills-tech.jpg";

const skills = {
  programmingLanguages: {
    icon: Code2,
    title: "Programming Languages",
    items: ["Java", "C", "C++", "Python", "PHP"],
  },
  webDevelopment: {
    icon: Globe,
    title: "Web Development",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap"],
  },
  toolsAndPlatforms: {
    icon: Wrench,
    title: "Tools & Platforms",
    items: ["JDBC", "Android Studio", "Firebase", "Figma", "Git", "VS Code", "NetBeans"],
  },
  languages: {
    icon: Languages,
    title: "Languages",
    items: ["English", "Tamil"],
  },
};

const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building modern applications
          </p>
        </div>

        <div className="mb-12">
          <img 
            src={skillsImage} 
            alt="Abstract programming and technology visualization" 
            className="rounded-2xl shadow-[var(--shadow-hover)] w-full h-64 object-cover"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([key, category]) => {
            const Icon = category.icon;
            return (
              <Card 
                key={key}
                className="p-8 hover:shadow-[var(--shadow-hover)] transition-all"
                style={{ background: 'var(--gradient-card)' }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-lg bg-accent/10">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <Badge 
                      key={skill}
                      variant="secondary" 
                      className="px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
