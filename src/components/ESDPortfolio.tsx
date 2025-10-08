import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Briefcase, Users, Scale, TrendingUp, Palette, Database, Heart } from "lucide-react";

const weekIcons = [GraduationCap, Briefcase, Users, Users, Scale, TrendingUp, Palette, Database, Heart];

const esdWeeks = [
  {
    week: 1,
    title: "Introduction & Course Overview",
    lecturer: "Ms. Vishaliney Pirathap",
    description: "Foundation session covering module objectives, structure, and bridging academic learning with industry requirements.",
    keyTakeaways: [
      "Clear module structure and expectations",
      "Connecting classroom learning with industry practice",
      "Guidance on setting personal learning goals"
    ],
  },
  {
    week: 2,
    title: "Industrial Visit: Unicom SD Software Company",
    description: "Explored a live IT company environment to observe workflows, agile practices, and teamwork dynamics.",
    keyTakeaways: [
      "Workspace design & collaborative culture",
      "Agile workflow, sprint planning, daily standups",
      "Hands-on exposure to Jira, Git, and project tools"
    ],
  },
  {
    week: 3,
    title: "Industry Attitudes & HR Expectations",
    lecturer: "Mr. Mahinthan Subenthiran",
    description: "Focused on HR roles, industry expectations, and career growth strategies.",
    keyTakeaways: [
      "Importance of professional attitude and cultural fit",
      "Technical and soft skills evaluation",
      "Continuous learning for career progression"
    ],
  },
  {
    week: 4,
    title: "Alumni Story: From SLIIT to Bohar Solutions",
    lecturer: "Mr. Gajarthan Thevarajah",
    description: "Insights on transitioning from student life to entrepreneurship and building real-world skills.",
    keyTakeaways: [
      "Action-oriented growth mindset",
      "Real projects over academic scores",
      "Mentorship and early initiative matter"
    ],
  },
  {
    week: 5,
    title: "Company & Business Law Fundamentals",
    lecturer: "Vaishnavy Shanmuganathan",
    description: "Overview of legal knowledge essential for employees and entrepreneurs.",
    keyTakeaways: [
      "Understanding contracts & NDAs",
      "Ethical business practices",
      "Legal awareness for workplace"
    ],
  },
  {
    week: 6,
    title: "Job Roles in Non-IT Fields",
    lecturer: "Ms. Sarmila Sivaraja",
    description: "Exploring career opportunities outside IT and applying transferable skills.",
    keyTakeaways: [
      "Marketing, consulting opportunities",
      "Leveraging IT skills in other sectors",
      "Long-term career planning"
    ],
  },
  {
    week: 7,
    title: "UI/UX Engineering & Industry Expectations",
    lecturer: "Mr. Ravichelvan Kanagasabapathy",
    description: "Deep dive into UI/UX design, user-centered development, and industry trends.",
    keyTakeaways: [
      "Balance aesthetics with usability",
      "Collaboration with developers",
      "Stay updated on design tools"
    ],
  },
  {
    week: 8,
    title: "Data Science Career Opportunities",
    lecturer: "Mr. Ravichelvan Kanagasabapathy",
    description: "Exploring skills, tools, and career paths in Data Science.",
    keyTakeaways: [
      "Programming, statistics essentials",
      "Practical experience via projects",
      "Transform data into insights"
    ],
  },
  {
    week: 9,
    title: "Managing Skills & Work-Life Balance",
    lecturer: "Kugashini Gunapagan",
    description: "Stress management techniques and strategies for achieving work-life balance.",
    keyTakeaways: [
      "Recognize and manage stress",
      "Lifestyle habits for productivity",
      "Gratitude and mindfulness practices"
    ],
  },
];

const ESDPortfolio = () => {
  return (
    <section id="esd" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            ESD <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Weekly learning journey through industry insights and professional development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {esdWeeks.map((week, index) => {
            const Icon = weekIcons[index];
            return (
              <Card 
                key={week.week}
                className="hover:shadow-[var(--shadow-hover)] transition-all hover:scale-[1.02]"
                style={{ background: 'var(--gradient-card)' }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="secondary" className="bg-accent/10 text-accent">
                      Week {week.week}
                    </Badge>
                    <div className="p-2 rounded-lg bg-accent/10">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                  <CardTitle className="text-lg">{week.title}</CardTitle>
                  {week.lecturer && (
                    <CardDescription className="text-xs">
                      Lecturer: {week.lecturer}
                    </CardDescription>
                  )}
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {week.description}
                  </p>
                  
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Key Takeaways:</h4>
                    <ul className="space-y-1">
                      {week.keyTakeaways.map((takeaway, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                          <span className="text-accent mt-1">•</span>
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ESDPortfolio;
