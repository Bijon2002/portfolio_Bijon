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
    <section id="skills" className="py-12 sm:py-16 lg:py-20" data-aos="fade-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4" data-aos="fade-up" data-aos-delay="200">
            Technical <span className="text-gradient" data-aos="zoom-in" data-aos-delay="400">Skills</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4" data-aos="fade-up" data-aos-delay="600">
            A comprehensive toolkit for building modern applications
          </p>
        </div>

        <div className="mb-8 sm:mb-12" data-aos="zoom-in" data-aos-delay="200">
          <img 
            src={skillsImage} 
            alt="Abstract programming and technology visualization" 
            className="rounded-xl sm:rounded-2xl shadow-[var(--shadow-hover)] w-full h-48 sm:h-56 md:h-64 object-cover"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {Object.entries(skills).map(([key, category], index) => {
            const Icon = category.icon;
            return (
              <Card 
                key={key}
                className="p-6 sm:p-8 hover:shadow-[var(--shadow-hover)] transition-all hover-lift hover-glow"
                style={{ background: 'var(--gradient-card)' }}
                data-aos="fade-up"
                data-aos-delay={400 + (index * 200)}
              >
                <div className="flex items-center gap-3 mb-4 sm:mb-6" data-aos="fade-left" data-aos-delay={600 + (index * 200)}>
                  <div className="p-2.5 sm:p-3 rounded-lg bg-accent/10" data-aos="zoom-in" data-aos-delay={800 + (index * 200)}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill, skillIndex) => (
                    <Badge 
                      key={skill}
                      variant="secondary" 
                      className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
                      data-aos="flip-left"
                      data-aos-delay={1000 + (index * 200) + (skillIndex * 50)}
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
