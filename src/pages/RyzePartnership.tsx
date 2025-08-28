import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Code, Users, TrendingUp, Zap, ExternalLink } from "lucide-react";

const RyzePartnership = () => {
  const partnershipTiers = [
    {
      stars: 1,
      title: "Bronze Developer",
      revenue: "15%",
      requirements: "Complete 3 projects",
      benefits: ["Basic project access", "Community support", "Learning resources"]
    },
    {
      stars: 3,
      title: "Silver Developer",
      revenue: "25%",
      requirements: "Maintain 4+ star rating",
      benefits: ["Priority projects", "Advanced tools", "Mentorship access", "Featured profile"]
    },
    {
      stars: 4,
      title: "Gold Developer",
      revenue: "35%",
      requirements: "Maintain 4.5+ star rating",
      benefits: ["Premium projects", "Direct client contact", "Revenue bonuses", "Marketing support"]
    },
    {
      stars: 5,
      title: "Platinum Developer",
      revenue: "50%",
      requirements: "Maintain 4.8+ star rating",
      benefits: ["Exclusive projects", "Partnership opportunities", "Maximum revenue share", "Brand ambassador"]
    }
  ];

  const platformFeatures = [
    {
      icon: Code,
      title: "Custom Project Marketplace",
      description: "Buy, sell, and request custom websites, portfolios, blogs, and e-commerce solutions."
    },
    {
      icon: Users,
      title: "Developer Community",
      description: "Connect with skilled developers and collaborate on innovative projects."
    },
    {
      icon: TrendingUp,
      title: "Revenue Sharing Model",
      description: "Earn competitive revenue shares based on your performance and client satisfaction."
    },
    {
      icon: Zap,
      title: "Instant Project Matching",
      description: "Advanced algorithm matches developers with projects that fit their skills and expertise."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-white/10 text-white border-white/20">
            RYZE Platform Partnership
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Join the RYZE Developer Network
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Become a part of our revolutionary platform where developers earn based on performance, 
            star ratings determine revenue share, and innovation drives success.
          </p>
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-gray-100 font-semibold"
            onClick={() => window.open("#", "_blank")}
          >
            Join RYZE Platform
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* How RYZE Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              How RYZE Platform Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A comprehensive ecosystem for custom web development projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {platformFeatures.map((feature, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-foreground">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Tiers */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Developer Partnership Tiers
            </h2>
            <p className="text-xl text-muted-foreground">
              Your star rating determines your revenue share and benefits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnershipTiers.map((tier, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow relative">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < tier.stars 
                              ? "text-yellow-400 fill-current" 
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <Badge 
                      variant="secondary" 
                      className="bg-gradient-to-r from-primary to-secondary text-white"
                    >
                      {tier.revenue}
                    </Badge>
                  </div>
                  <CardTitle className="text-foreground">{tier.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {tier.requirements}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tier.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="text-sm text-muted-foreground flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Why Partner with RYZE?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex-shrink-0 flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Performance-Based Earnings</h3>
                    <p className="text-muted-foreground">
                      Higher star ratings directly translate to increased revenue share and better project opportunities.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex-shrink-0 flex items-center justify-center">
                    <Users className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Quality Client Base</h3>
                    <p className="text-muted-foreground">
                      Work with vetted clients on meaningful projects including portfolios, blogs, and e-commerce sites.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex-shrink-0 flex items-center justify-center">
                    <Zap className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Instant Opportunities</h3>
                    <p className="text-muted-foreground">
                      Our platform instantly matches you with projects that align with your skills and preferences.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:text-center">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground">Ready to Get Started?</CardTitle>
                  <CardDescription>
                    Join thousands of developers already earning on the RYZE platform
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button 
                    className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                    onClick={() => window.open("#", "_blank")}
                  >
                    Join RYZE Platform
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">
                    Start with Bronze tier and work your way up to Platinum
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

export default RyzePartnership;