import Cal from "@calcom/embed-react";
import { cn } from "@/lib/utils";
import aiIcon from "@/assets/ai-icon.png";

interface CTASectionProps {
  title: string;
  description?: string;
  className?: string;
}

export function CTASection({
  title,
  description,
  className
}: CTASectionProps) {
  return (
    <section className={cn(
      "bg-background text-foreground",
      "py-12 sm:py-24 md:py-32 px-4",
      className
    )}>
      <div className="mx-auto flex max-w-container flex-col items-center gap-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted border border-border">
          <img src={aiIcon} alt="AI" className="w-5 h-5" />
          <span className="text-xs font-medium text-muted-foreground">Book a Call</span>
        </div>
        <h2 className="max-w-[720px] text-4xl lg:text-6xl font-bold tracking-tight font-jakarta">
          {title.split('Dyota AI')[0]}
          <br />
          <span className="block">Dyota AI</span>
        </h2>
        {description && (
          <p className="text-lg max-w-[600px] text-muted-foreground mb-8">
            {description}
          </p>
        )}
        <div className="w-full max-w-5xl">
          <Cal
            calLink="pratik-kadam/30min"
            config={{
              layout: "month_view",
              theme: "light"
            }}
            style={{
              width: "100%",
              height: "100%",
              overflow: "scroll"
            }}
          />
        </div>
      </div>
    </section>
  );
}
