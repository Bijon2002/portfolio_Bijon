import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Calendar, MapPin } from "lucide-react";
import educationImage from "@/assets/education.jpg";

const Education = () => {
  return (
    <section id="education" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient">Education</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Building a strong foundation in computer science and software engineering
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden hover:shadow-[var(--shadow-hover)] transition-all">
            <div className="h-64 overflow-hidden">
              <img 
                src={educationImage} 
                alt="SLIIT NORTHERN UNI campus building" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <CardHeader>
              <CardTitle className="text-2xl">
                B.Sc (Hons) Computer Science & Software Engineering
              </CardTitle>
              <CardDescription className="text-lg">SLIIT NORTHERN UNI</CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>Expected Graduation: October 2026</span>
              </div>
              
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 mt-1" />
                <span>Sri Lanka Institute of Information Technology, Northern University</span>
              </div>
              
              <p className="text-foreground leading-relaxed">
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
