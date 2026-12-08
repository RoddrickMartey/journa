import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

function HeroSection() {
  const navigate = useNavigate();
  return (
    <section className="relative w-full overflow-hidden px-6 pb-20 pt-24 text-center md:pb-28 md:pt-32">
      {/* Floating Emojis Container */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Top Left - Writing/Pencil */}
        <div
          className="absolute top-[15%] left-[10%] md:left-[20%] animate-hero-artifact opacity-50"
          style={{ animationDelay: "0s" }}
        >
          <i
            className="em em-writing_hand text-4xl md:text-5xl"
            aria-role="presentation"
            aria-label="WRITING HAND"
          ></i>
        </div>

        {/* Middle Right - Rocket/Growth */}
        <div
          className="absolute top-[25%] right-[10%] md:right-[18%] animate-hero-artifact opacity-60"
          style={{ animationDelay: "1.5s" }}
        >
          <i
            className="em em-rocket text-4xl md:text-5xl"
            aria-role="presentation"
            aria-label="ROCKET"
          ></i>
        </div>

        {/* Bottom Left - Sparkles/Ideas */}
        <div
          className="absolute bottom-[20%] left-[15%] md:left-[22%] animate-hero-artifact opacity-45"
          style={{ animationDelay: "3s" }}
        >
          <i
            className="em em-sparkles text-3xl md:text-4xl"
            aria-role="presentation"
            aria-label="SPARKLES"
          ></i>
        </div>

        {/* Bottom Right - Notebook */}
        <div
          className="absolute bottom-[15%] right-[12%] md:right-[25%] animate-hero-artifact opacity-50"
          style={{ animationDelay: "4.5s" }}
        >
          <i
            className="em em-ledger text-4xl md:text-5xl"
            aria-role="presentation"
            aria-label="LEDGER"
          ></i>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl">
        <h1 className="mb-7 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-foreground md:text-6xl lg:text-7xl">
          Journa — A Simple Space for <br />
          <span className="bg-gradient-to-r from-primary via-primary to-(--chart-2) bg-clip-text italic text-transparent">Sharing Ideas</span> and
          Stories.
        </h1>

        <p className="mx-auto max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
          Journa is a clean, straightforward platform for writing and sharing
          blogs, articles, and personal insights — designed to help creators
          express ideas easily without unnecessary complexity.
        </p>

        <div className="mt-10 flex justify-center gap-3">
          <Button onClick={() => navigate("/auth/login")} size="lg" className="h-12 rounded-full px-7 shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5">
            Start Writing
          </Button>
          <Button variant="outline" size="lg" className="h-12 rounded-full border-border/80 bg-background/65 px-7 backdrop-blur-sm">
            Explore Stories
          </Button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
