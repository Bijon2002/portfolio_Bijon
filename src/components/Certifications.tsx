import { Card } from "@/components/ui/card";
import { Award, Calendar, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Salesforce Certified AI Associate",
    issuer: "Salesforce",
    date: "Dec 2024",
    credentialId: "5481816",
    skills: ["Salesforce", "AI", "Artificial Intelligence"]
  },
  {
    title: "Introduction to JIRA",
    issuer: "Simplilearn",
    date: "Jul 2025",
    credentialId: "8691201",
    skills: ["Jira"]
  },
  {
    title: "Problem Solving (Basic)",
    issuer: "HackerRank",
    date: "Jul 2025",
    credentialId: "21475CC5C3B1",
    skills: ["Problem Solving", "Algorithms"]
  },
  {
    title: "Web Design for Beginners",
    issuer: "University of Moratuwa",
    date: "Jun 2025",
    credentialId: "5H8SY8JApG",
    skills: ["Web Design", "HTML", "CSS", "Front-End Development"]
  },
  {
    title: "Prompt Engineering 101",
    issuer: "KodeKloud",
    date: "May 2025",
    credentialId: "74636bc0-c600-4620-b8b8-21b0e2ed696d",
    skills: ["Prompt Engineering", "AI"]
  },
  {
    title: "eLibraryUSA Online Training",
    issuer: "eLibraryUSA",
    date: "May 2025",
    credentialId: "010634",
    skills: ["Digital Literacy", "Online Research", "Information Access"]
  },
  {
    title: "Introduction to Programming Using Java",
    issuer: "Sololearn",
    date: "Feb 2025",
    credentialId: "CC-DSDZ8OQM",
    skills: ["Java"]
  },
  {
    title: "Introduction to C++",
    issuer: "Sololearn",
    date: "Aug 2024",
    credentialId: "CC-5YXFJ3HG",
    skills: ["C++"]
  },
  {
    title: "C Programming Basics",
    issuer: "LinkedIn",
    date: "Apr 2024",
    credentialId: "1aaeb2352973185d67b4190d51f1c3323c23411c5b0fd5127b12d23ead0b14b0",
    skills: ["C", "C Programming Language"]
  },
  {
    title: "Introduction to Python",
    issuer: "Sololearn",
    date: "Mar 2024",
    skills: ["Python"]
  },
  {
    title: "Git Essential Training",
    issuer: "LinkedIn",
    date: "Dec 2023",
    skills: ["Git"]
  },
  {
    title: "Succeeding in Web Development: Full Stack and Front End",
    issuer: "LinkedIn",
    date: "Oct 2023",
    skills: ["Front-End Development", "Full-Stack Development", "UX Research"]
  },
  {
    title: "UX Design: 1 Overview",
    issuer: "LinkedIn",
    date: "Oct 2023",
    skills: ["User Experience Design", "User Interface Design", "UX Research"]
  },
  {
    title: "Introduction to HTML",
    issuer: "Sololearn",
    date: "Aug 2023",
    skills: ["HTML5"]
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-12 sm:py-16 lg:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4" data-aos="fade-up" data-aos-delay="200">
            Certifications & <span className="text-gradient" data-aos="zoom-in" data-aos-delay="400">Learning</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4" data-aos="fade-up" data-aos-delay="600">
            Continuous learning and professional development achievements
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {certifications.map((cert, index) => (
            <Card 
              key={index}
              className="p-4 sm:p-6 hover:shadow-[var(--shadow-hover)] transition-all hover:scale-105 cursor-default"
              data-aos="fade-up"
              data-aos-delay={200 + (index * 100)}
              style={{ background: 'var(--gradient-card)' }}
            >
              <div className="flex items-start gap-3 mb-3">
                <Award className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-semibold text-sm sm:text-base mb-1">{cert.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2">{cert.issuer}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    <span>{cert.date}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1">
                  {cert.skills.slice(0, 3).map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                  {cert.skills.length > 3 && (
                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                      +{cert.skills.length - 3} more
                    </span>
                  )}
                </div>
                
                {cert.credentialId && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <ExternalLink className="w-3 h-3" />
                    <span>ID: {cert.credentialId}</span>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;

