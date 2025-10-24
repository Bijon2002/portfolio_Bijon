import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Calendar, ThumbsUp, MessageCircle, Share } from "lucide-react";

const topLikedPosts = [
  {
    title: "🎓 Salesforce Certified AI Associate Achievement!",
    content: "Proud to announce that I've successfully completed the Salesforce Certified AI Associate certification! This milestone represents my commitment to staying current with emerging technologies and AI innovations. Excited to apply these skills in real-world projects! 🤖📚",
    date: "Dec 2024",
    engagement: {
      likes: 45,
      comments: 22,
      shares: 12
    },
    type: "Achievement",
    linkedinUrl: "https://www.linkedin.com/in/marisilin-bijosilin/",
    image: "/images/linkedin-post-1.jpg" // Add real LinkedIn post image
  },
  {
    title: "🚀 Excited to share my journey as a Software Engineer Intern at CodeVita!",
    content: "Thrilled to be working with Flutter, Laravel, and other cutting-edge technologies to develop innovative software solutions. Every day brings new learning opportunities and challenges that help me grow as a developer. Grateful for this amazing experience! 💻✨",
    date: "Jul 2025",
    engagement: {
      likes: 38,
      comments: 18,
      shares: 8
    },
    type: "Professional",
    linkedinUrl: "https://www.linkedin.com/in/marisilin-bijosilin/",
    image: "/images/linkedin-post-2.jpg"
  },
  {
    title: "💡 Leading the RentTent Project - Boarding Management System",
    content: "Excited to share our latest project RentTent, a futuristic all-in-one web platform connecting boarding seekers with trusted providers and local food vendors. Built with Laravel and MySQL, featuring a premium user-friendly interface. Proud of our team's dedication to solving real-world problems! 🏠🍽️",
    date: "Oct 2025",
    engagement: {
      likes: 32,
      comments: 15,
      shares: 7
    },
    type: "Project",
    linkedinUrl: "https://www.linkedin.com/in/marisilin-bijosilin/",
    image: "/images/linkedin-post-3.jpg"
  },
  {
    title: "🎯 Board of Directors | Rotaract Club of Chunnakam",
    content: "Proud to serve as a Board Member of the Rotaract Club of Chunnakam, where we empower youth, lead community projects, and drive impactful change through service, leadership, and fellowship. Grateful for the opportunity to grow while making a difference. 🌍💡",
    date: "Recent",
    engagement: {
      likes: 28,
      comments: 12,
      shares: 5
    },
    type: "Leadership",
    linkedinUrl: "https://www.linkedin.com/in/marisilin-bijosilin/",
    image: "/images/linkedin-post-4.jpg"
  },
  {
    title: "🌟 Committee Member at Yarl Salesforce Ohana",
    content: "Honored to be part of the Yarl Salesforce Ohana committee, contributing to Salesforce community initiatives and professional development programs. Looking forward to empowering fellow developers and sharing knowledge within our amazing community! 🤝💼",
    date: "Jan 2025",
    engagement: {
      likes: 25,
      comments: 10,
      shares: 4
    },
    type: "Community",
    linkedinUrl: "https://www.linkedin.com/in/marisilin-bijosilin/",
    image: "/images/linkedin-post-5.jpg"
  }
];

const RecentActivities = () => {
  return (
    <section id="activities" className="py-12 sm:py-16 lg:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4" data-aos="fade-up" data-aos-delay="200">
            Top <span className="text-gradient" data-aos="zoom-in" data-aos-delay="400">Liked Posts</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4" data-aos="fade-up" data-aos-delay="600">
            Most engaging content from my professional journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topLikedPosts.map((post, index) => (
            <Card 
              key={index}
              className="hover:shadow-[var(--shadow-hover)] transition-all hover:scale-105 cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={200 + (index * 100)}
              style={{ background: 'var(--gradient-card)' }}
              onClick={() => window.open(post.linkedinUrl, '_blank')}
            >
              <CardContent className="p-0">
                {/* LinkedIn Post Image */}
                {post.image && (
                  <div className="relative h-32 sm:h-40 overflow-hidden rounded-t-lg">
                    <img 
                      src={post.image} 
                      alt={`LinkedIn post: ${post.title}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback if image doesn't exist
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="absolute top-2 right-2">
                      <Badge 
                        variant="outline" 
                        className={`text-xs bg-white/90 ${
                          post.type === 'Leadership' ? 'border-green-500 text-green-600' :
                          post.type === 'Professional' ? 'border-blue-500 text-blue-600' :
                          post.type === 'Achievement' ? 'border-yellow-500 text-yellow-600' :
                          post.type === 'Project' ? 'border-purple-500 text-purple-600' :
                          'border-gray-500 text-gray-600'
                        }`}
                      >
                        {post.type}
                      </Badge>
                    </div>
                  </div>
                )}
                
                <div className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-accent" />
                  </div>

                  <h3 className="font-semibold text-sm mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-xs text-muted-foreground mb-4 line-clamp-3">{post.content}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="w-3 h-3" />
                        <span>{post.engagement.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        <span>{post.engagement.comments}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Share className="w-3 h-3" />
                        <span>{post.engagement.shares}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8" data-aos="fade-up" data-aos-delay="800">
          <a 
            href="https://www.linkedin.com/in/marisilin-bijosilin/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            View All Posts on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default RecentActivities;
