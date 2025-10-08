import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
  <section id="contact" className="py-12 sm:py-16 lg:py-20" data-aos="fade-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            Have a project in mind or just want to connect? I'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 max-w-6xl mx-auto">
          <div className="space-y-4 sm:space-y-6" data-aos="fade-right" data-aos-delay="80">
            <Card className="hover:shadow-[var(--shadow-hover)] transition-all" data-aos="fade-up" data-aos-delay="120">
              <CardContent className="flex items-start gap-3 sm:gap-4 p-4 sm:p-6">
                <div className="p-2.5 sm:p-3 rounded-lg bg-accent/10 flex-shrink-0">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold mb-1.5 sm:mb-2 text-sm sm:text-base">Email</h3>
                  <a href="mailto:nesanthenu@gmail.com" className="text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors block break-all">
                    nesanthenu@gmail.com
                  </a>
                  <a href="mailto:sinthujanr@sliit.lk" className="text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors block break-all">
                    sinthujanr@sliit.lk
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-[var(--shadow-hover)] transition-all" data-aos="fade-up" data-aos-delay="160">
              <CardContent className="flex items-start gap-3 sm:gap-4 p-4 sm:p-6">
                <div className="p-2.5 sm:p-3 rounded-lg bg-accent/10 flex-shrink-0">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold mb-1.5 sm:mb-2 text-sm sm:text-base">Phone</h3>
                  <a href="tel:+94763031959" className="text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors">
                    +94 76 303 1959
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-[var(--shadow-hover)] transition-all" data-aos="fade-up" data-aos-delay="200">
              <CardContent className="flex items-start gap-3 sm:gap-4 p-4 sm:p-6">
                <div className="p-2.5 sm:p-3 rounded-lg bg-accent/10 flex-shrink-0">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold mb-1.5 sm:mb-2 text-sm sm:text-base">Location</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Vigneswara Lane, Atchuvely South<br />
                    Jaffna, Sri Lanka
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="hover:shadow-[var(--shadow-hover)] transition-all" data-aos="fade-left" data-aos-delay="240">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-lg sm:text-xl">Send a Message</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <Label htmlFor="name" className="text-sm">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="mt-1.5"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email" className="text-sm">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className="mt-1.5"
                  />
                </div>
                
                <div>
                  <Label htmlFor="subject" className="text-sm">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="What's this about?"
                    className="mt-1.5"
                  />
                </div>
                
                <div>
                  <Label htmlFor="message" className="text-sm">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Your message here..."
                    rows={5}
                    className="mt-1.5"
                  />
                </div>
                
                <Button type="submit" className="w-full" size="lg">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
