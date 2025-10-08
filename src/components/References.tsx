import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Mail, Phone } from "lucide-react";

const references = [
  {
    name: "Mr. V.A.M.R. Sinthujan",
    role: "Lecturer, Department of IT",
    university: "SLIIT NORTHERN UNI",
    email: "sinthujan.r@sliit.lk",
    phone: "+94 779902255",
  },
  {
    name: "Mr. K. Thiruthanigesan",
    role: "Lecturer, Faculty of Computing",
    university: "SLIIT NORTHERN UNI",
    email: "thiruthanigesan.k@sliit.lk",
    phone: "+94 779902255",
  },
];

const References = () => {
  return (
    <section id="references" className="py-12 sm:py-16 lg:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
            <span className="text-gradient">References</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            Academic mentors who can speak to my work and character
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {references.map((reference, index) => (
            <Card 
              key={index}
              className="hover:shadow-[var(--shadow-hover)] transition-all"
              style={{ background: 'var(--gradient-card)' }}
            >
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-lg sm:text-xl">{reference.name}</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  {reference.role}<br />
                  {reference.university}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-2.5 sm:space-y-3 p-4 sm:p-6 pt-0">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent flex-shrink-0" />
                  <a 
                    href={`mailto:${reference.email}`}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors break-all"
                  >
                    {reference.email}
                  </a>
                </div>
                
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent flex-shrink-0" />
                  <a 
                    href={`tel:${reference.phone}`}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors"
                  >
                    {reference.phone}
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default References;
