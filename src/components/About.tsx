import { Card } from "@/components/ui/card";
import { Lightbulb, Users, Brain, Clock, MessageSquare, RefreshCw } from "lucide-react";
import aboutImage from "@/assets/about-workspace.jpg";

const competencies = [
  { icon: Lightbulb, label: "Creativity" },
  { icon: Users, label: "Leadership" },
  { icon: Brain, label: "Critical Thinking" },
  { icon: Clock, label: "Time Management" },
  { icon: MessageSquare, label: "Communication" },
  { icon: RefreshCw, label: "Adaptable" },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Passionate about technology and committed to continuous learning
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-slide-up">
            <img 
              src={aboutImage} 
              alt="Developer workspace with laptop showing code" 
              className="rounded-2xl shadow-[var(--shadow-hover)] w-full h-auto"
            />
          </div>

          <div className="space-y-6 animate-fade-in">
            <p className="text-lg leading-relaxed">
              I'm Guganeshan Thenugan, a second-year B.Sc. (Hons) Computer Science and Software Engineering 
              student at SLIIT NORTHERN UNI. My journey in technology has equipped me with strong programming 
              skills and a passion for crafting innovative web and software solutions.
            </p>
            <p className="text-lg leading-relaxed">
              Proficient in Java, C, C++, Python, PHP, and modern web technologies including HTML, CSS, 
              JavaScript, and React. Skilled in database design, mobile app development, and UI/UX design, 
              with a strong focus on real-world problem solving.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-center mb-8">Core Competencies</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {competencies.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card 
                  key={index}
                  className="p-6 text-center hover:shadow-[var(--shadow-hover)] transition-all hover:scale-105 cursor-default"
                  style={{ background: 'var(--gradient-card)' }}
                >
                  <Icon className="w-8 h-8 mx-auto mb-3 text-accent" />
                  <p className="font-medium">{item.label}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
