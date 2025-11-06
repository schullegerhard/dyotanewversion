import React from "react";
import aiIcon from "@/assets/ai-icon.png";
import vercelIcon from "@/assets/integrations/vercel.svg";
import twilioIcon from "@/assets/integrations/twilio.svg";
import supabaseIcon from "@/assets/integrations/supabase.svg";
import googleDocsIcon from "@/assets/integrations/google-docs.svg";
import figjamIcon from "@/assets/integrations/figjam.svg";
import elevenlabsIcon from "@/assets/integrations/elevenlabs.svg";
import clickupIcon from "@/assets/integrations/clickup.svg";
import calendlyIcon from "@/assets/integrations/calendly.svg";
import slackIcon from "@/assets/integrations/slack.svg";
import salesforceIcon from "@/assets/integrations/salesforce.svg";
import notionIcon from "@/assets/integrations/notion.svg";
import linearIcon from "@/assets/integrations/linear.svg";
import hubspotIcon from "@/assets/integrations/hubspot.svg";
import googleDriveIcon from "@/assets/integrations/google-drive.svg";
import googleCalendarIcon from "@/assets/integrations/google-calendar.svg";
import googleMailIcon from "@/assets/integrations/google-mail.svg";
import githubIcon from "@/assets/integrations/github.svg";
import airtableIcon from "@/assets/integrations/airtable.svg";

const ICONS_ROW1 = [
  vercelIcon,
  twilioIcon,
  supabaseIcon,
  googleDocsIcon,
  figjamIcon,
  notionIcon,
  linearIcon,
  hubspotIcon,
  googleDriveIcon,
];

const ICONS_ROW2 = [
  elevenlabsIcon,
  clickupIcon,
  calendlyIcon,
  slackIcon,
  salesforceIcon,
  googleCalendarIcon,
  googleMailIcon,
  githubIcon,
  airtableIcon,
];

// Utility to repeat icons enough times
const repeatedIcons = (icons: string[], repeat = 4) => Array.from({ length: repeat }).flatMap(() => icons);

export default function IntegrationHero() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-4 rounded-md bg-muted border border-border">
          <img src={aiIcon} alt="AI" className="w-5 h-5" />
          <span className="text-xs font-medium text-muted-foreground">Integrations</span>
        </div>
        <h1 className="text-4xl lg:text-6xl font-bold tracking-tight font-jakarta">
          Integrates with
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
          Seamlessly integrate with your favorite tools
        </p>

        {/* Carousel */}
        <div className="mt-12 overflow-hidden relative pb-2">
          {/* Row 1 */}
          <div className="flex gap-10 whitespace-nowrap animate-scroll-left">
            {repeatedIcons(ICONS_ROW1, 4).map((src, i) => (
              <div key={i} className="h-16 w-16 flex-shrink-0 rounded-full bg-background border border-border shadow-md flex items-center justify-center">
                <img src={src} alt="icon" className="h-10 w-10 object-contain" />
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex gap-10 whitespace-nowrap mt-6 animate-scroll-right">
            {repeatedIcons(ICONS_ROW2, 4).map((src, i) => (
              <div key={i} className="h-16 w-16 flex-shrink-0 rounded-full bg-background border border-border shadow-md flex items-center justify-center">
                <img src={src} alt="icon" className="h-10 w-10 object-contain" />
              </div>
            ))}
          </div>

          {/* Fade overlays */}
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-background to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-background to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
