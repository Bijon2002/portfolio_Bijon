import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Calendar, MapPin } from "lucide-react";
import educationImage from "@/assets/education.jpg";

const Education = () => {
  return (
    <section id="education" className="py-12 sm:py-16 lg:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
            <span className="text-gradient">Education</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            Building a strong foundation in computer science and software engineering
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden hover:shadow-[var(--shadow-hover)] transition-all">
            <div className="h-48 sm:h-56 md:h-64 overflow-hidden">
              <img 
                src={educationImage} 
                alt="SLIIT NORTHERN UNI campus building" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-xl sm:text-2xl">
                B.Sc (Hons) Computer Science & Software Engineering
              </CardTitle>
              <CardDescription className="text-base sm:text-lg">SLIIT NORTHERN UNI</CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-3 sm:space-y-4 p-4 sm:p-6 pt-0">
              <div className="flex items-center gap-2 text-muted-foreground text-sm sm:text-base">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                <span>Expected Graduation: October 2026</span>
              </div>
              
              <div className="flex items-start gap-2 text-muted-foreground text-sm sm:text-base">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-1 flex-shrink-0" />
                <span>Sri Lanka Institute of Information Technology, Northern University</span>
              </div>
              
              <p className="text-sm sm:text-base text-foreground leading-relaxed">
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
