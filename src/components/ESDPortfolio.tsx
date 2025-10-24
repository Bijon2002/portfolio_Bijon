import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Briefcase, Users, Scale, TrendingUp, Palette, Database, Heart, Lightbulb } from "lucide-react";

const weekIcons = [GraduationCap, Briefcase, Users, Users, Scale, TrendingUp, Palette, Database, Heart];

const esdWeeks = [
{
  week: 1,
  title: "Kickoff & Module Overview",
  lecturer: "Ms. Vishaliney Pirathap",
  images: [], // No images for intro week
  introduction: `The opening session of the Employability Skills Development (ESD) module laid the foundation for the entire course. It focused on connecting academic learning to real-world industry expectations and setting a clear roadmap for personal and professional growth. Topics included the overall course structure, key learning outcomes, and resources/tools for collaboration and engagement.`,
  keyTakeaways: [
    "Clear understanding of the module's goals, structure, and timeline.",
    "Awareness of how classroom theory connects to practical industry applications.",
    "Guidance on defining personal learning objectives and measuring progress.",
    "Introduction to tools and platforms for learning, collaboration, and project tracking.",
    "Motivation to approach the module with focus, discipline, and a professional mindset."
  ],
  whatWasLearned: [
    "How to link theoretical knowledge with practical scenarios in professional settings.",
    "What is expected in terms of participation, projects, and skill application.",
    "How to actively engage with course content, tools, and collaborative platforms.",
    "Foundations for self-directed learning and continuous personal growth."
  ],
  personalReflection: `This session gave me a strong start and a clear sense of direction. I feel confident in approaching the ESD module with a focus on real-world relevance, personal growth, and professional development. It motivated me to actively participate and align my learning objectives with industry expectations.`
},

  {
    week: 2,
    title: "Industrial Visit",
    lecturer: "Unicom SD Software Company",
    images: [
      { src: "/images/unicom-group.jpg", alt: "Group photo at Unicom SD" },
      { src: "/images/unicom-workspace.jpg", alt: "Inside the Unicom SD office workspace" },
      { src: "/images/unicom-presentation.jpg", alt: "Learning session with industry professionals" }
    ],
    introduction: `As part of our academic curriculum, we had the opportunity to visit Unicom SD Software Company, a modern and fast-growing IT firm. This visit bridged the gap between theoretical learning and real-world software development practices.`,
    keyTakeaways: [
      "Explored workspace design: open office concepts, focused zones, collaborative areas.",
      "Observed team structure: front-end, back-end, QA, and DevOps roles.",
      "Witnessed live project demonstrations.",
      "Learned tools: Jira, Trello, Git.",
      "Understood agile practices: stand-ups, sprint planning.",
      "Professional conduct and teamwork are key.",
      "Observed industry tech: React, Node.js, Python, etc."
    ],
    whatWasLearned: [
      "Project Execution: From requirement gathering to deployment.",
      "Team Dynamics: Collaboration and role contributions.",
      "Workplace Environment: Professional yet inclusive atmosphere.",
      "Professional Conduct: Punctuality, commitment, responsibility.",
      "Agile Workflow: Adaptive planning and continuous improvement.",
      "Career Awareness: Insight into software dev, QA, DevOps, PM, UI/UX paths."
    ],
    personalReflection: `This industrial visit gave me a clear picture of the professional IT world. Seeing teams operate, projects managed, and tools/methodologies applied helped me connect classroom concepts to practice. It was motivating and clarified my future career in tech.`
  },
  {
    week: 3,
    title: "HR Perspectives: Industry Expectations & Attitudes",
    lecturer: "Mr. Mahinthan Subenthiran-, Group Manager – Human Resources, NU, MT, MW (SL)",
    images: [
      { src: "/images/week3-hr.jpg", alt: "HR session" },
      { src: "/images/week3-hr2.jpg", alt: "HR session" },
       { src: "/images/hr3.jpg", alt: "HR session" }
    ],
    introduction: `This session emphasized HR’s role in shaping employee growth and organizational success, focusing on expectations from professionals entering the workforce.`,
    keyTakeaways: [
      "HR evaluates both technical and interpersonal skills.",
      "Understanding company policies, labor laws, and rights is crucial.",
      "Continuous learning and adaptability drive career growth."
    ],
    whatWasLearned: [
      "Aligned personal goals with organizational objectives.",
      "Recognized the impact of professionalism and networking.",
      "Developed awareness of HR's role in career growth."
    ],
    personalReflection: `I gained clarity on the HR perspective, motivating me to refine my attitude, communication, and professional skills.`
  },
  {
    week: 4,
    title: "Alumni Insights: From SLIIT to Entrepreneurship",
    lecturer: "Mr. Gajarthan Thevarajah- Co-Founder & CEO of Bohar Solutions (Pvt) Ltd.",
    images: [
      { src: "/images/week4-alumni.jpg", alt: "Alumni session" },
      { src: "/images/week4-alumni2.jpg", alt: "Alumni session" },
      { src: "/images/week4-alumni3.jpg", alt: "Alumni session" }
    ],
    introduction: `The session highlighted the journey from university to establishing a career and entrepreneurship, emphasizing action, projects, and mentorship.`,
    keyTakeaways: [
      "Practical experience outweighs academic scores.",
      "Soft skills are critical alongside technical expertise.",
      "Start small, learn by doing, seek mentorship early."
    ],
    whatWasLearned: [
      "Prioritized projects and skill-building over GPA.",
      "Valued networking and mentorship.",
      "Learned to take immediate action."
    ],
    personalReflection: `Inspired to build real projects, engage with mentors, and showcase skills actively in my professional journey.`
  },
  {
    week: 5,
    title: "Company & Business Law Essentials",
    lecturer: "Vaishnavy Shanmuganathan- Attorney-at- Law",
    images: [
      { src: "/images/week5-law.jpg", alt: "Law session" },
       { src: "/images/week5-law1.jpg", alt: "Law session" },
        { src: "/images/week5-law2.jpg", alt: "Law session" }
    ],
    introduction: `Focused on foundational legal knowledge for employees and entrepreneurs: compliance, contracts, NDAs, and ethical business practices.`,
    keyTakeaways: [
      "Importance of understanding company/business law.",
      "Contracts and NDAs safeguard organizations and employees.",
      "Ethical awareness prevents disputes."
    ],
    whatWasLearned: [
      "Acquired awareness of legal frameworks.",
      "Recognized compliance as integral to operations.",
      "Understood entrepreneurship needs legal literacy."
    ],
    personalReflection: `Enhanced my understanding of how legal knowledge supports responsible professional conduct.`
  },
  {
    week: 6,
    title: "Exploring Non-IT Career Opportunities",
    lecturer: "Ms. Sarmila Sivaraja-Google Women Techmakers Global Ambassador, Founder & CEO, 2SF Labs",
    images: [
      { src: "/images/week6-career.jpg", alt: "Non-IT career insights" },
       { src: "/images/week6-career2.jpg", alt: "Non-IT career insights" }
    ],
    introduction: `Explored transferable skills and career paths beyond IT, including consulting, marketing, and entrepreneurship.`,
    keyTakeaways: [
      "IT skills are transferable to multiple industries.",
      "Entrepreneurship and consulting offer diverse avenues.",
      "Strategic goal setting and networking are essential."
    ],
    whatWasLearned: [
      "Expanded perspective beyond IT careers.",
      "Recognized importance of soft skills.",
      "Gained insight into entrepreneurial thinking."
    ],
    personalReflection: `Inspired to consider varied career paths and leverage my skills creatively.`
  },
  {
    week: 7,
    title: "UI/UX Engineering & Industry Standards-Technical Lead, HCLTech Sri Lanka",
    lecturer: "Mr. Ravichelvan Kanagasabapathy",
    images: [
      { src: "/images/ui.jpg", alt: "UI/UX session" },
      { src: "/images/ui2.jpg", alt: "UI/UX session" },
      { src: "/images/ui3.jpg", alt: "UI/UX session" }
    ],
    introduction: `Focused on UI/UX principles, design thinking, usability, and collaboration with developers for seamless digital experiences.`,
    keyTakeaways: [
      "Balance aesthetics and functionality.",
      "Front-end knowledge improves collaboration.",
      "Continuous learning enhances employability."
    ],
    whatWasLearned: [
      "Mastered design principles user-centrically.",
      "Understood technical integration for smoother execution.",
      "Prepared to meet industry expectations as a UI/UX engineer."
    ],
    personalReflection: `Motivated to refine design skills and adopt a user-centered mindset in all projects.`
  },
  {
    week: 8,
    title: "Data Science Career Insights",
    lecturer: "Mr. Ravichelvan Kanagasabapathy- Technical Lead, HCLTech Sri Lanka",
    images: [
      { src: "/images/data.jpg", alt: "Data Science session" }
    ],
    introduction: `Explored data science opportunities, skills, tools, practical experience, and industry trends.`,
    keyTakeaways: [
      "Critical skills: statistics, programming, data visualization.",
      "Hands-on projects and competitions are vital.",
      "Analytical thinking and problem-solving valued by employers."
    ],
    whatWasLearned: [
      "Built awareness of essential data science tools.",
      "Understood practical experience importance.",
      "Developed mindset to translate data into insights."
    ],
    personalReflection: `Inspired to enhance my data science skills and pursue practical projects.`
  },
  {
    week: 9,
    title: "Managing Skills & Work-Life Balance",
    lecturer: "Kugashini Gunapagan-(MHPSS practitioner & counsellor)",
    images: [
      { src: "/images/kuga.jpg", alt: "Work-life balance session" },
       { src: "/images/kuga1.jpg", alt: "Work-life balance session" },
        { src: "/images/kuga3.jpg", alt: "Work-life balance session" }
    ],
    introduction: `Focused on stress management, resilience, and strategies to maintain work-life balance for sustained productivity and well-being.`,
    keyTakeaways: [
      "Different stress types need tailored coping strategies.",
      "Lifestyle habits and mindfulness improve productivity.",
      "Gratitude, breathing, and digital detox enhance resilience."
    ],
    whatWasLearned: [
      "Learned practical stress management techniques.",
      "Recognized impact of balance on success.",
      "Developed resilient mindset for long-term growth."
    ],
    personalReflection: `Empowered to apply strategies that enhance well-being, resilience, and productivity.`
  },
];

const ESDPortfolio = () => {
  return (
    <section id="esd" className="py-12 sm:py-16 lg:py-20" data-aos="fade-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4" data-aos="fade-up" data-aos-delay="200">
            ESD <span className="text-gradient" data-aos="zoom-in" data-aos-delay="400">Portfolio</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4" data-aos="fade-up" data-aos-delay="600">
            Weekly learning journey through industry insights and professional development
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
                data-aos="fade-up"
                data-aos-delay={400 + (index * 100)}
              >
                <CardHeader className="p-4 sm:p-6" data-aos="fade-up" data-aos-delay={600 + (index * 100)}>
                  <div className="flex items-start justify-between mb-3" data-aos="fade-left" data-aos-delay={800 + (index * 100)}>
                    <Badge variant="secondary" className="bg-accent/10 text-accent text-xs sm:text-sm">
                      Week {week.week}
                    </Badge>
                    <div className="p-2 rounded-lg bg-accent/10" data-aos="zoom-in" data-aos-delay={1000 + (index * 100)}>
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                    </div>
                  </div>
                  <CardTitle className="text-lg sm:text-xl lg:text-2xl mb-2" data-aos="fade-up" data-aos-delay={1200 + (index * 100)}>{week.title}</CardTitle>
                  <CardDescription className="text-xs sm:text-sm" data-aos="fade-up" data-aos-delay="1400">
                    <span className="font-medium">Lecturer:</span> {week.lecturer}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6 p-4 sm:p-6 pt-0">
                  <p className="text-sm sm:text-base text-foreground leading-relaxed" data-aos="fade-up" data-aos-delay={1600 + (index * 100)}>
                    {week.introduction}
                  </p>

                  <div className="grid md:grid-cols-3 gap-4 sm:gap-6" data-aos="zoom-in" data-aos-delay={1800 + (index * 100)}>
                    {week.images?.map((img, i) => (
                      <img key={i} src={img.src} alt={img.alt} className="rounded-lg shadow-md" 
                           data-aos="flip-left" data-aos-delay={2000 + (index * 100) + (i * 100)} />
                    ))}
                  </div>

                  <div className="pt-4" data-aos="fade-up" data-aos-delay={2200 + (index * 100)}>
                    <h4 className="font-semibold mb-2 text-sm sm:text-base" data-aos="fade-left" data-aos-delay={2400 + (index * 100)}>Key Takeaways</h4>
                    <ul className="list-disc list-inside space-y-1 sm:space-y-2 text-sm sm:text-base">
                      {week.keyTakeaways.map((takeaway, i) => (
                        <li key={i} data-aos="fade-left" data-aos-delay={2600 + (index * 100) + (i * 50)}>{takeaway}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4" data-aos="fade-up" data-aos-delay={2800 + (index * 100)}>
                    <h4 className="font-semibold mb-2 text-sm sm:text-base" data-aos="fade-left" data-aos-delay={3000 + (index * 100)}>What Was Learned</h4>
                    <ul className="list-disc list-inside space-y-1 sm:space-y-2 text-sm sm:text-base">
                      {week.whatWasLearned.map((learned, i) => (
                        <li key={i} data-aos="fade-left" data-aos-delay={3200 + (index * 100) + (i * 50)}>{learned}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-border" data-aos="fade-up" data-aos-delay={3400 + (index * 100)}>
                    <h4 className="font-semibold mb-2 text-sm sm:text-base" data-aos="fade-left" data-aos-delay={3600 + (index * 100)}>Personal Reflection</h4>
                    <p className="text-sm sm:text-base italic bg-secondary/50 p-3 sm:p-4 rounded-lg" data-aos="zoom-in" data-aos-delay={3800 + (index * 100)}>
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
