import { Link } from "react-router-dom";
import { ExternalLink, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">R</span>
              </div>
              <span className="font-bold text-xl text-foreground">RYZE</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Empowering the next generation through AI-powered internships and web development services.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/ryze-partnership" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  RYZE Partnership
                </Link>
              </li>
              <li>
                <Link to="/internships" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Internships
                </Link>
              </li>
              <li>
                <Link to="/apply" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Apply Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Programs</h3>
            <ul className="space-y-2">
              <li className="text-muted-foreground text-sm">AI Web Development</li>
              <li className="text-muted-foreground text-sm">Python with AI</li>
              <li className="text-muted-foreground text-sm">AI Automations</li>
              <li className="text-muted-foreground text-sm">Full Stack with AI</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-muted-foreground text-sm">
                <Mail className="h-4 w-4" />
                <span>contact@ryze.com</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground text-sm">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground text-sm">
                <MapPin className="h-4 w-4" />
                <span>Tech Hub, Innovation City</span>
              </div>
            </div>
            
            {/* External Platform Link */}
            <button 
              onClick={() => window.open("#", "_blank")}
              className="flex items-center space-x-1 text-primary hover:text-primary-hover text-sm transition-colors"
            >
              <span>Visit RYZE Platform</span>
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © 2024 RYZE. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;