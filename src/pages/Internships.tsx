import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Brain, Code, Zap, Award, ArrowRight, Clock, Users, GraduationCap } from "lucide-react";

const Internships = () => {
  const internships = [
    {
      id: "ai-web-dev",
      icon: Brain,
      title: "AI Web Development",
      duration: "12 weeks",
      level: "Intermediate",
      description: "Master modern web development with integrated AI technologies. Build intelligent web applications using React, Node.js, and cutting-edge AI APIs.",
      highlights: [
        "AI-powered frontend components",
        "Machine learning integration",
        "Real-time AI applications",
        "Modern web frameworks"
      ],
      projects: [
        "AI Chatbot Integration",
        "Smart Content Management System",
        "Intelligent E-commerce Platform"
      ],
      certification: "Certified AI Web Developer"
    },
    {
      id: "python-ai",
      icon: Code,
      title: "Python with AI",
      duration: "10 weeks", 
      level: "Beginner to Advanced",
      description: "Comprehensive Python programming combined with machine learning and AI automation. From basics to advanced AI model development and deployment.",
      highlights: [
        "Python fundamentals to advanced",
        "Machine learning algorithms",
        "Data science techniques",
        "AI model deployment"
      ],
      projects: [
        "Predictive Analytics Dashboard",
        "Computer Vision Application",
        "Natural Language Processing Tool"
      ],
      certification: "Certified Python AI Developer"
    },
    {
      id: "ai-automation",
      icon: Zap,
      title: "AI Automations",
      duration: "8 weeks",
      level: "Intermediate",
      description: "Create intelligent automation systems that streamline business processes. Learn to build AI-powered workflows and automation tools.",
      highlights: [
        "Process automation design",
        "AI workflow integration",
        "Business intelligence tools",
        "Automated decision systems"
      ],
      projects: [
        "Smart Email Marketing System",
        "Automated Data Processing Pipeline",
        "Intelligent Customer Service Bot"
      ],
      certification: "Certified AI Automation Specialist"
    },
    {
      id: "fullstack-ai",
      icon: Award,
      title: "Full Stack with AI",
      duration: "16 weeks",
      level: "Advanced",
      description: "Complete full-stack development enhanced with AI capabilities. Build end-to-end applications with intelligent features and modern architecture.",
      highlights: [
        "Frontend and backend development",
        "Database design and management",
        "AI service integration",
        "Cloud deployment strategies"
      ],
      projects: [
        "AI-Enhanced Social Platform",
        "Intelligent Business Analytics Tool",
        "Smart IoT Management System"
      ],
      certification: "Certified Full Stack AI Developer"
    }
  ];

  const programBenefits = [
    {
      icon: Users,
      title: "Real-time Project Experience",
      description: "Work on actual client projects and build a professional portfolio"
    },
    {
      icon: GraduationCap,
      title: "Industry Certification",
      description: "Receive recognized certification upon successful program completion"
    },
    {
      icon: Clock,
      title: "Flexible Learning",
      description: "Part-time schedule designed for working professionals and students"
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'beginner to advanced':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'advanced':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-white/10 text-white border-white/20">
            Professional Development Programs
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            AI-Powered Internship Programs
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Gain hands-on experience with real-world projects, earn industry certification, 
            and launch your career in AI and web development.
          </p>
        </div>
      </section>

      {/* Program Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Why Choose Our Programs?
            </h2>
            <p className="text-xl text-muted-foreground">
              Real experience, real certification, real career advancement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {programBenefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internship Programs */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Choose Your Path
            </h2>
            <p className="text-xl text-muted-foreground">
              Four specialized programs designed to advance your career
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {internships.map((internship, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-all duration-300 h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                      <internship.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-right">
                      <Badge className={getLevelColor(internship.level)}>
                        {internship.level}
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">{internship.duration}</p>
                    </div>
                  </div>
                  <CardTitle className="text-xl text-foreground mb-2">
                    {internship.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {internship.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Program Highlights</h4>
                    <ul className="space-y-1">
                      {internship.highlights.map((highlight, highlightIndex) => (
                        <li key={highlightIndex} className="text-sm text-muted-foreground flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Real-World Projects</h4>
                    <ul className="space-y-1">
                      {internship.projects.map((project, projectIndex) => (
                        <li key={projectIndex} className="text-sm text-muted-foreground flex items-center">
                          <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-2 flex-shrink-0" />
                          {project}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">Certification</p>
                        <p className="text-sm text-muted-foreground">{internship.certification}</p>
                      </div>
                      <Link to="/apply">
                        <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                          Apply Now
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join our next cohort and become a certified AI developer with real-world experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/apply">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 px-8 py-4"
              >
                Apply for Internship
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4"
              >
                Have Questions? Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Internships;