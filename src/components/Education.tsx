import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Calendar, MapPin } from "lucide-react";
import educationImage from "@/assets/education.jpg";

const Education = () => {
  return (
    <section id="education" className="py-12 sm:py-16 lg:py-20 bg-secondary/30" data-aos="fade-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4" data-aos="fade-up" data-aos-delay="200">
            <span className="text-gradient" data-aos="zoom-in" data-aos-delay="400">Education</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4" data-aos="fade-up" data-aos-delay="600">
            Building a strong foundation in computer science and software engineering
          </p>
        </div>

        <div className="max-w-4xl mx-auto" data-aos="zoom-in" data-aos-delay="400">
          <Card className="p-6 sm:p-8 hover-lift hover-glow" style={{ background: 'var(--gradient-card)' }} data-aos="flip-up" data-aos-delay="600">
            <div className="h-48 sm:h-56 md:h-64 overflow-hidden" data-aos="zoom-in" data-aos-delay="800">
              <img 
                src={educationImage} 
                alt="SLIIT NORTHERN UNI campus building" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <CardHeader className="p-4 sm:p-6" data-aos="fade-up" data-aos-delay="1000">
              <CardTitle className="text-xl sm:text-2xl" data-aos="fade-left" data-aos-delay="1200">
                B.Sc (Hons) Computer Science & Software Engineering
              </CardTitle>
              <CardDescription className="text-base sm:text-lg" data-aos="fade-left" data-aos-delay="1400">SLIIT NORTHERN UNI</CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-3 sm:space-y-4 p-4 sm:p-6 pt-0">
              <div className="flex items-center gap-2 text-muted-foreground text-sm sm:text-base" data-aos="fade-up" data-aos-delay="1600">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" data-aos="zoom-in" data-aos-delay="1800" />
                <span>Expected Graduation: October 2026</span>
              </div>
              
              <div className="flex items-start gap-2 text-muted-foreground text-sm sm:text-base" data-aos="fade-up" data-aos-delay="2000">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-1 flex-shrink-0" data-aos="zoom-in" data-aos-delay="2200" />
                <span>Sri Lanka Institute of Information Technology, Northern University</span>
              </div>
              
              <p className="text-sm sm:text-base text-foreground leading-relaxed" data-aos="fade-up" data-aos-delay="2400">
                Comprehensive curriculum focused on software engineering principles, programming, 
                web & mobile development, and modern software practices. Gaining hands-on experience 
                through academic projects and industry-aligned coursework.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;
