import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Briefcase, Users, Scale, TrendingUp, Palette, Database, Heart, Lightbulb } from "lucide-react";

const weekIcons = [GraduationCap, Briefcase, Users, Users, Scale, TrendingUp, Palette, Database, Heart];

const esdWeeks = [
  {
    week: 1,
    title: "Kickoff & Module Overview",
    lecturer: "Ms. Vishaliney Pirathap",
    description: "The opening session set the foundation for the Employability Skills Development module. We explored the course structure, expectations, and how academic knowledge links to industry needs.",
    keyInsights: [
      "Clear module objectives and roadmap.",
      "Importance of connecting theory with real-world applications.",
      "Guidance for defining personal learning targets."
    ],
    learningOutcomes: [
      "Understood the link between classroom theory and industry practices.",
      "Recognized what is expected throughout the module.",
      "Learned to actively apply concepts to practical scenarios."
    ],
    personalReflection: "This session gave me a strong start and a clear sense of direction to approach the course with real-world relevance.",
  },
  {
    week: 2,
    title: "Industrial Visit: Unicom SD Software Company",
    lecturer: "Industry Professionals",
    description: "We visited Unicom SD Software Company to observe live software development operations. This provided insight into team collaboration, project workflows, and professional tools used in the IT industry.",
    keyInsights: [
      "Exposure to collaborative office design and team setups.",
      "Understanding roles across front-end, back-end, QA, and DevOps.",
      "Experience with Jira, Git, and agile practices."
    ],
    learningOutcomes: [
      "Grasped real-world project execution from requirement gathering to deployment.",
      "Recognized the importance of teamwork and professional conduct.",
      "Learned agile workflows and industry-standard project management techniques."
    ],
    personalReflection: "This visit bridged theory and practice, giving me confidence and a clear vision of the IT workplace.",
  },
  {
    week: 3,
    title: "HR Perspectives: Industry Expectations & Attitudes",
    lecturer: "Mr. Mahinthan Subenthiran",
    description: "This session emphasized the strategic role of HR in shaping employee growth and organizational success, focusing on expectations from professionals entering the workforce.",
    keyInsights: [
      "HR evaluates both technical and interpersonal skills.",
      "Understanding company policies, labor laws, and rights is crucial.",
      "Continuous learning and adaptability drive career growth."
    ],
    learningOutcomes: [
      "Aligned personal goals with organizational objectives.",
      "Recognized how professionalism and networking impact opportunities.",
      "Developed awareness of HR's role in career development."
    ],
    personalReflection: "I gained clarity on the HR perspective, motivating me to refine my attitude, communication, and professional skills.",
  },
  {
    week: 4,
    title: "Alumni Insights: From SLIIT to Entrepreneurship",
    lecturer: "Mr. Gajarthan Thevarajah",
    description: "This session highlighted the journey from university to establishing a career and entrepreneurship, emphasizing action, project experience, and mentorship.",
    keyInsights: [
      "Practical experience outweighs academic scores.",
      "Soft skills are as critical as technical expertise.",
      "Start small, learn by doing, and seek mentorship early."
    ],
    learningOutcomes: [
      "Prioritized projects and skill-building over GPA.",
      "Understood the value of networking and mentorship.",
      "Learned to take immediate action rather than waiting for the perfect time."
    ],
    personalReflection: "Inspired to build real projects, engage with mentors, and actively showcase skills in my professional journey.",
  },
  {
    week: 5,
    title: "Company & Business Law Essentials",
    lecturer: "Vaishnavy Shanmuganathan",
    description: "Focused on foundational legal knowledge essential for employees and entrepreneurs, including compliance, contracts, NDAs, and ethical business practices.",
    keyInsights: [
      "Importance of company and business law understanding.",
      "Contracts and NDAs safeguard organizations and employees.",
      "Ethical awareness is crucial to avoid legal disputes."
    ],
    learningOutcomes: [
      "Acquired awareness of legal frameworks in professional settings.",
      "Recognized compliance as integral to business operations.",
      "Understood entrepreneurship requires legal literacy for sustainability."
    ],
    personalReflection: "Enhanced my understanding of how legal knowledge supports responsible and ethical professional conduct.",
  },
  {
    week: 6,
    title: "Exploring Non-IT Career Opportunities",
    lecturer: "Ms. Sarmila Sivaraja",
    description: "Explored transferable skills and career paths beyond IT, including consulting, marketing, and entrepreneurship, emphasizing strategy and long-term planning.",
    keyInsights: [
      "Skills from IT are transferable to multiple industries.",
      "Entrepreneurship and consulting offer diverse career avenues.",
      "Strategic goal setting and networking are essential."
    ],
    learningOutcomes: [
      "Expanded perspective beyond IT-focused careers.",
      "Recognized importance of soft skills in non-IT fields.",
      "Gained insight into entrepreneurial thinking."
    ],
    personalReflection: "Inspired to consider varied career paths and leverage my skills creatively in multiple sectors.",
  },
  {
    week: 7,
    title: "UI/UX Engineering & Industry Standards",
    lecturer: "Mr. Ravichelvan Kanagasabapathy",
    description: "Focused on UI/UX principles, design thinking, usability, and collaboration with developers to meet industry expectations for seamless digital experiences.",
    keyInsights: [
      "Balancing aesthetics and functionality is key.",
      "Front-end technical knowledge improves collaboration.",
      "Continuous learning and trend awareness enhance employability."
    ],
    learningOutcomes: [
      "Mastered design principles with user-centric focus.",
      "Understood technical integration for smoother project execution.",
      "Prepared to meet industry expectations as a UI/UX engineer."
    ],
    personalReflection: "Motivated to refine my design skills and adopt a user-centered mindset in all projects.",
  },
  {
    week: 8,
    title: "Data Science Career Insights",
    lecturer: "Mr. Ravichelvan Kanagasabapathy",
    description: "Explored data science opportunities for graduates, focusing on skills, tools, practical experience, and industry trends to enter the data-driven workforce.",
    keyInsights: [
      "Critical skills include statistics, programming, and data visualization.",
      "Hands-on experience via projects and competitions is vital.",
      "Employers value analytical thinking and problem-solving abilities."
    ],
    learningOutcomes: [
      "Built awareness of essential data science tools and methodologies.",
      "Understood importance of practical experience for employability.",
      "Developed mindset to translate data into actionable insights."
    ],
    personalReflection: "Inspired to enhance my data science skills and pursue projects to gain practical experience.",
  },
  {
    week: 9,
    title: "Managing Skills & Work-Life Balance",
    lecturer: "Kugashini Gunapagan",
    description: "Focused on stress management, resilience building, and strategies to maintain work-life balance for sustained productivity and well-being.",
    keyInsights: [
      "Different stress types require tailored coping strategies.",
      "Lifestyle habits and mindfulness improve productivity.",
      "Consistent practices like gratitude, breathing, and digital detox enhance resilience."
    ],
    learningOutcomes: [
      "Learned practical stress management techniques.",
      "Recognized the impact of balance on personal and professional success.",
      "Developed a resilient mindset for long-term growth."
    ],
    personalReflection: "Empowered to apply strategies that enhance well-being, resilience, and professional productivity.",
  },
];

const ESDPortfolio = () => {
  return (
    <section id="esd" className="py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
            ESD <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            Weekly learning journey and professional development — a curated summary of sessions, industry visits, key takeaways, learning outcomes, and personal reflections.
          </p>
        </div>

        <div className="space-y-6 sm:space-y-8 max-w-5xl mx-auto">
          {esdWeeks.map((week, index) => {
            const Icon = weekIcons[index];
            return (
              <Card 
                key={week.week}
                className="hover:shadow-[var(--shadow-hover)] transition-all"
                style={{ background: 'var(--gradient-card)' }}
              >
                <CardHeader className="p-4 sm:p-6">
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="secondary" className="bg-accent/10 text-accent text-xs sm:text-sm">
                      Week {week.week}
                    </Badge>
                    <div className="p-2 rounded-lg bg-accent/10">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                    </div>
                  </div>
                  <CardTitle className="text-lg sm:text-xl lg:text-2xl mb-2">{week.title}</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">
                    <span className="font-medium">Lecturer:</span> {week.lecturer}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-6 pt-0">
                  <p className="text-sm sm:text-base text-foreground leading-relaxed">
                    {week.description}
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-center gap-2">
                        <Lightbulb className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent flex-shrink-0" />
                        <h4 className="font-semibold text-sm sm:text-base">Key Insights</h4>
                      </div>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {week.keyInsights.map((insight, i) => (
                          <li key={i} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-accent mt-1 font-bold flex-shrink-0">•</span>
                            <span>{insight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent flex-shrink-0" />
                        <h4 className="font-semibold text-sm sm:text-base">Learning Outcomes</h4>
                      </div>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {week.learningOutcomes.map((outcome, i) => (
                          <li key={i} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-accent mt-1 font-bold flex-shrink-0">•</span>
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-3 sm:pt-4 border-t border-border">
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm sm:text-base">
                      <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent flex-shrink-0" />
                      Personal Reflection
                    </h4>
                    <p className="text-xs sm:text-sm italic text-muted-foreground bg-secondary/50 p-3 sm:p-4 rounded-lg">
                      "{week.personalReflection}"
                    </p>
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
