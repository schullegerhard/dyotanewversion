import { Twitter } from "lucide-react";
import dyotaLogo from "@/assets/dyota-logo.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-8">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={dyotaLogo} alt="Dyota AI" className="h-8" />
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <a 
              href="#integrations" 
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#integrations')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              Integrations
            </a>
            <a 
              href="#testimonials" 
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#testimonials')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              Testimonials
            </a>
            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              Contact
            </a>
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://x.com/dyotaai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-border mb-6" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} Dyota AI</p>
          <div className="flex items-center gap-4">
            <span>Made by Dyota AI</span>
            <a
              href="mailto:pratik@dyotaai.com"
              className="hover:text-foreground transition-colors"
            >
              pratik@dyotaai.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
