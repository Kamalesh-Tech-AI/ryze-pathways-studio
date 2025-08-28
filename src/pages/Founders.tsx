import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Linkedin, Twitter, Mail, ExternalLink } from "lucide-react";

const Founders = () => {
  const founders = [
    {
      name: "Alex Thompson",
      role: "Co-Founder & CEO",
      image: "/placeholder-founder-1.jpg", // Placeholder for now
      bio: "Visionary leader with 10+ years in AI and machine learning. Former senior engineer at Google AI, Alex brings deep technical expertise and strategic thinking to drive RYZE's mission of democratizing AI education.",
      expertise: ["Artificial Intelligence", "Machine Learning", "Strategic Leadership", "Product Development"],
      achievements: [
        "Led AI initiatives serving 100M+ users",
        "Published 15+ research papers in top-tier conferences", 
        "Built and scaled multiple tech startups",
        "Mentor to 50+ AI entrepreneurs"
      ],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "alex@ryze.com"
      }
    },
    {
      name: "Sarah Chen",
      role: "Co-Founder & CTO",
      image: "/placeholder-founder-2.jpg", // Placeholder for now
      bio: "Full-stack architect and AI automation specialist. With a PhD in Computer Science from MIT, Sarah has pioneered innovative web technologies and leads our technical vision for next-generation development platforms.",
      expertise: ["Full-Stack Development", "AI Automation", "System Architecture", "Technical Innovation"],
      achievements: [
        "Architected platforms handling 10M+ daily transactions",
        "Created revolutionary AI automation frameworks",
        "Led engineering teams at 3 unicorn startups",
        "Speaker at 25+ international tech conferences"
      ],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "sarah@ryze.com"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-white/10 text-white border-white/20">
            Leadership Team
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Meet Our Founders
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Visionary leaders combining decades of AI expertise, technical innovation, 
            and educational passion to shape the future of technology learning.
          </p>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {founders.map((founder, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Image and Contact */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <Card className="border-border overflow-hidden">
                    <CardContent className="p-0">
                      {/* Placeholder for founder image */}
                      <div className="w-full h-96 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                            <span className="text-3xl font-bold text-white">
                              {founder.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <p className="text-muted-foreground text-sm">Photo Coming Soon</p>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <div className="flex flex-wrap gap-2 mb-4">
                          {founder.expertise.map((skill, skillIndex) => (
                            <Badge key={skillIndex} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex space-x-3">
                          <Button size="sm" variant="outline" onClick={() => window.open(founder.social.linkedin, '_blank')}>
                            <Linkedin className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => window.open(founder.social.twitter, '_blank')}>
                            <Twitter className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => window.open(`mailto:${founder.social.email}`)}>
                            <Mail className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Content */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                        {founder.name}
                      </h2>
                      <p className="text-xl text-primary font-semibold">
                        {founder.role}
                      </p>
                    </div>

                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {founder.bio}
                    </p>

                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-4">
                        Key Achievements
                      </h3>
                      <ul className="space-y-2">
                        {founder.achievements.map((achievement, achievementIndex) => (
                          <li key={achievementIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                            <span className="text-muted-foreground">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8">
              Our Shared Vision
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-12">
              "We believe that the future belongs to those who can harness the power of AI and modern web technologies. 
              Our mission is to make this future accessible to everyone through hands-on learning, real-world projects, 
              and a supportive community of innovators."
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white font-bold">AI</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">AI-First Education</h3>
                  <p className="text-sm text-muted-foreground">
                    Integrating artificial intelligence into every aspect of learning and development
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <ExternalLink className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Real-World Impact</h3>
                  <p className="text-sm text-muted-foreground">
                    Creating meaningful projects that solve actual problems for real clients
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white font-bold">∞</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Lifelong Learning</h3>
                  <p className="text-sm text-muted-foreground">
                    Building a community where continuous growth and innovation thrive
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Founders;