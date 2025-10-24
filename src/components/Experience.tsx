import { Card } from "@/components/ui/card";
import { Briefcase, MapPin, Calendar, ExternalLink } from "lucide-react";

const experiences = [
  {
    title: "Software Engineer Intern",
    company: "CodeVita (Pvt) Ltd.",
    location: "Jaffna District, Northern Province, Sri Lanka",
    type: "Remote",
    duration: "Jul 2025 - Present",
    period: "4 mos",
    description: "Working with Flutter, Laravel and other modern technologies to develop innovative software solutions.",
    skills: ["Flutter", "Laravel", "Software Development", "Remote Work"]
  }
];

const volunteering = [
  {
    title: "Board of Directors",
    organization: "Rotaract Club of Chunnakam",
    location: "Chunnakam",
    duration: "Current",
    description: "Empowering youth, leading community projects, and driving impactful change through service, leadership, and fellowship.",
    skills: ["Leadership", "Community Service", "Youth Empowerment", "Project Management"]
  },
  {
    title: "Committee Member",
    organization: "Yarl Salesforce Ohana",
    location: "Northern Province",
    duration: "Jan 2025 - Present",
    period: "10 mos",
    description: "Contributing to Salesforce community initiatives and professional development programs.",
    skills: ["Salesforce", "Community Building", "Professional Development"]
  },
  {
    title: "Student Union - Committee Member",
    organization: "Northern UNI",
    location: "Northern Province",
    duration: "Sep 2024 - Present",
    period: "1 yr 2 mos",
    description: "Representing student interests and organizing university events and activities.",
    skills: ["Student Leadership", "Event Organization", "Student Advocacy"]
  },
  {
    title: "Sergeant-at-Arms (SAA)",
    organization: "Rotaract Club of Chunnakam",
    location: "Chunnakam",
    duration: "Jun 2024 - Jun 2025",
    period: "1 yr 1 mo",
    description: "Maintaining order and discipline during club meetings and events.",
    skills: ["Leadership", "Event Management", "Discipline"]
  },
  {
    title: "Committee Member",
    organization: "Sirakukal Amayam",
    location: "Northern Province",
    duration: "Jan 2025 - Present",
    period: "10 mos",
    description: "Contributing to social service initiatives and community development projects.",
    skills: ["Social Service", "Community Development", "Volunteer Management"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-12 sm:py-16 lg:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4" data-aos="fade-up" data-aos-delay="200">
            Experience & <span className="text-gradient" data-aos="zoom-in" data-aos-delay="400">Volunteering</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4" data-aos="fade-up" data-aos-delay="600">
            Professional experience and community involvement
          </p>
        </div>

        {/* Professional Experience */}
        <div className="mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-center" data-aos="fade-up" data-aos-delay="200">
            Professional Experience
          </h3>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <Card 
                key={index}
                className="p-6 hover:shadow-[var(--shadow-hover)] transition-all"
                data-aos="fade-up"
                data-aos-delay={200 + (index * 100)}
                style={{ background: 'var(--gradient-card)' }}
              >
                <div className="flex items-start gap-4">
                  <Briefcase className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h4 className="text-lg sm:text-xl font-semibold">{exp.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.duration}</span>
                        {exp.period && <span>({exp.period})</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-accent mb-2">
                      <span className="font-medium">{exp.company}</span>
                      <ExternalLink className="w-4 h-4" />
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                      <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <span 
                          key={skillIndex}
                          className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Volunteering Experience */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold mb-8 text-center" data-aos="fade-up" data-aos-delay="200">
            Volunteering & Leadership
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {volunteering.map((vol, index) => (
              <Card 
                key={index}
                className="p-6 hover:shadow-[var(--shadow-hover)] transition-all hover:scale-105"
                data-aos="fade-up"
                data-aos-delay={200 + (index * 100)}
                style={{ background: 'var(--gradient-card)' }}
              >
                <div className="flex items-start gap-4">
                  <Briefcase className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold mb-1">{vol.title}</h4>
                    <p className="text-sm text-accent mb-2">{vol.organization}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <MapPin className="w-3 h-3" />
                      <span>{vol.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <Calendar className="w-3 h-3" />
                      <span>{vol.duration}</span>
                      {vol.period && <span>({vol.period})</span>}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{vol.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {vol.skills.map((skill, skillIndex) => (
                        <span 
                          key={skillIndex}
                          className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

