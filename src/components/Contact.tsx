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
        <div className="text-center mb-12 sm:mb-16 animate-fade-in" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4" data-aos="fade-up" data-aos-delay="200">
            Get In <span className="text-gradient" data-aos="zoom-in" data-aos-delay="400">Touch</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4" data-aos="fade-up" data-aos-delay="600">
            Have a project in mind or just want to connect? I'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 max-w-6xl mx-auto">
          <div className="space-y-4 sm:space-y-6" data-aos="fade-right" data-aos-delay="400">
            <Card className="hover:shadow-[var(--shadow-hover)] transition-all" data-aos="flip-left" data-aos-delay="600">
              <CardContent className="flex items-start gap-3 sm:gap-4 p-4 sm:p-6">
                <div className="p-2.5 sm:p-3 rounded-lg bg-accent/10 flex-shrink-0" data-aos="zoom-in" data-aos-delay="800">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div className="min-w-0" data-aos="fade-left" data-aos-delay="1000">
                  <h3 className="font-semibold mb-1.5 sm:mb-2 text-sm sm:text-base">Email</h3>
                  <a href="mailto:bijonbijosilin@gmail.com" className="text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors block break-all">
                    bijonbijosilin@gmail.com
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-[var(--shadow-hover)] transition-all" data-aos="flip-left" data-aos-delay="800">
              <CardContent className="flex items-start gap-3 sm:gap-4 p-4 sm:p-6">
                <div className="p-2.5 sm:p-3 rounded-lg bg-accent/10 flex-shrink-0" data-aos="zoom-in" data-aos-delay="1000">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div className="min-w-0" data-aos="fade-left" data-aos-delay="1200">
                  <h3 className="font-semibold mb-1.5 sm:mb-2 text-sm sm:text-base">Phone</h3>
                  <a href="tel:+94773155125" className="text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors">
                    +94 773-155-125
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-[var(--shadow-hover)] transition-all" data-aos="flip-left" data-aos-delay="1000">
              <CardContent className="flex items-start gap-3 sm:gap-4 p-4 sm:p-6">
                <div className="p-2.5 sm:p-3 rounded-lg bg-accent/10 flex-shrink-0" data-aos="zoom-in" data-aos-delay="1200">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div className="min-w-0" data-aos="fade-left" data-aos-delay="1400">
                  <h3 className="font-semibold mb-1.5 sm:mb-2 text-sm sm:text-base">Location</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Jaffna, Sri Lanka
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="hover:shadow-[var(--shadow-hover)] transition-all" data-aos="fade-left" data-aos-delay="600">
            <CardHeader className="p-4 sm:p-6" data-aos="fade-up" data-aos-delay="800">
              <CardTitle className="text-lg sm:text-xl" data-aos="zoom-in" data-aos-delay="1000">Send a Message</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div data-aos="fade-up" data-aos-delay="1200">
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
                
                <div data-aos="fade-up" data-aos-delay="1400">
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
                
                <div data-aos="fade-up" data-aos-delay="1600">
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
                
                <div data-aos="fade-up" data-aos-delay="1800">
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
                
                <Button type="submit" className="w-full" size="lg" data-aos="zoom-in" data-aos-delay="2000">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 sm:mt-16 text-center" data-aos="fade-up" data-aos-delay="600">
          <h3 className="text-lg sm:text-xl font-semibold mb-4">Connect with me</h3>
          <div className="flex justify-center gap-4 sm:gap-6 lg:gap-8">
            <a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover-scale">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-gray-400 hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 19c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8zM12 8v8m4-4H8" />
              </svg>
            </a>

            <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="hover-scale">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-gray-400 hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v6m0 4v2m-4-4v2m0-6V8m4 0H8m8 0a4 4 0 01-8 0m8 0a4 4 0 014 4v8a4 4 0 01-4 4H8a4 4 0 01-4-4v-8a4 4 0 014-4h8z" />
              </svg>
            </a>

            <a href="https://github.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover-scale">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-gray-400 hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2C6.48 2 2 6.48 2 12c0 4.418 3.582 8 8 8 4.418 0 8-3.582 8-8 0-4.48-3.582-8-8-8zm0 14.5c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3zm0-10.5c-2.485 0-4.5 2.015-4.5 4.5S9.515 16 12 16s4.5-2.015 4.5-4.5S14.485 6 12 6z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
