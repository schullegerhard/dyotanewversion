import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import GridBackground from "@/components/ui/grid-background";
import NavbarComponent from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LineShadowText } from "@/components/ui/line-shadow-text";
import aiIcon from "@/assets/ai-icon.png";
import { StatsDashboard } from "@/components/StatsDashboard";
import IntegrationHero from "@/components/ui/integration-hero";
import { TestimonialsSection } from "@/components/ui/testimonials-section";
import { CTASection } from "@/components/ui/cta-section";
import reAlineLogo from "@/assets/re-aline-logo.png";
import andrewLinePhoto from "@/assets/andrew-line.png";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <NavbarComponent />
      {/* Background */}
      <div className="absolute inset-0">
        <GridBackground />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section id="home" className="container mx-auto px-4 pt-20 pb-32">
          <div className="flex flex-col items-center text-center space-y-6 max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted border border-border">
              <img src={aiIcon} alt="AI" className="w-5 h-5" />
              <span className="text-xs font-medium text-muted-foreground">AI Workforce For Your Business</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl leading-none font-jakarta font-semibold tracking-tighter text-balance sm:text-6xl md:text-7xl lg:text-8xl">
              Your AI Service{" "}
              <LineShadowText className="italic" shadowColor="hsl(262 68% 60%)">
                Partner
              </LineShadowText>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl tracking-wide">
              Work smarter and grow faster with your AI partner.
            </p>

            {/* CTA Buttons */}
            <div className="flex justify-center pt-6">
              <a 
                href="https://cal.com/pratik-kadam/30min" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-gradient-to-r from-[#B8D4FF] to-[#3B82F6] text-white text-sm font-medium shadow-[0_1px_2px_0_#B8C1E6_inset,0_0.707px_0.707px_-0.583px_rgba(46,64,128,0.35),0_1.807px_1.807px_-1.167px_rgba(46,64,128,0.34),0_3.622px_3.622px_-1.75px_rgba(46,64,128,0.33),0_6.866px_6.866px_-2.333px_rgba(46,64,128,0.30),0_13.647px_13.647px_-2.917px_rgba(46,64,128,0.26),0_30px_30px_-3.5px_rgba(46,64,128,0.15)] hover:opacity-90 transition-opacity"
              >
                Book Now
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>

        {/* Stats Dashboard Section */}
        <section id="features">
          <StatsDashboard />
        </section>

        {/* Integrations Section */}
        <section id="integrations">
          <IntegrationHero />
        </section>

        {/* Testimonials Section */}
        <section id="testimonials">
          <TestimonialsSection
          title="What Our Clients Say"
          description="Hear from businesses who've transformed their workflows with our solutions"
          testimonials={[
            {
              author: {
                name: "RE ALINE",
                handle: "re-aline.com",
                avatar: reAlineLogo
              },
              text: "Partnering with @dyotaai transformed the way we handle automation. Their strategic approach helped us streamline complex workflows, reduce manual work, and scale faster than expected. They didn't just execute, they re-engineered our systems for long-term efficiency and growth. The impact on our operations has been transformative.",
              href: "https://re-aline.com"
            },
            {
              author: {
                name: "Andrew Line",
                handle: "LinkedIn",
                avatar: andrewLinePhoto
              },
              text: "What impressed me most about @dyotaai was how easy they were to work with. Even with a 12-hour time difference, they were always prepared, on time, and proactive. I never had to chase updates or over-explain things; they understood the vision right away and delivered exactly what I needed. It felt like having a top-tier in-house team, just remote.",
              href: "https://www.linkedin.com/in/andrewline/"
            }
          ]}
        />
        </section>

        {/* Call to Action Section */}
        <section id="contact">
          <CTASection
            title="Ready to work with Dyota AI"
            description="Book a 30-minute consultation to discuss how we can help transform your business"
          />
        </section>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
