import React, { useEffect } from "react";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface SuccessPageProps {
  onReset: () => void;
}

export const SuccessPage: React.FC<SuccessPageProps> = ({ onReset }) => {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    // Lazy-load confetti to avoid bundling size until needed
    import("canvas-confetti").then(({ default: confetti }) => {
      const duration = 3000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 10 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          clearInterval(interval);
          return;
        }
        const particleCount = 50 * (timeLeft / duration);
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ["#FFCC00", "#FFD54F", "#FFB300", "#FFC107", "#FFF176"],
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ["#FFCC00", "#FFD54F", "#FFB300", "#FFC107", "#FFF176"],
        });
      }, 250);

      cleanup = () => clearInterval(interval);
    });

    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-bg flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_hsl(48_100%_20%_/_0.18),_transparent_55%)]" />
      <Card className="w-full max-w-2xl bg-gradient-card/90 backdrop-blur-md border-border/50 shadow-2xl">
        <CardContent className="p-8 lg:p-12 text-center relative z-10">
          <div className="mb-8">
            <div className="relative inline-block">
              <CheckCircle className="w-24 h-24 text-primary mx-auto mb-6 animate-pulse" />
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
              Form Submitted Successfully! 🎉
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Thank you for completing the onboarding form. Our team at Email Outreach Company will review your information and get back to you within 24 hours.
            </p>
            <div className="bg-primary/5 p-6 rounded-lg border border-border/50 mb-8">
              <h3 className="text-xl font-semibold mb-3">What's Next?</h3>
              <ul className="text-left space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                  We'll analyze your requirements and create a custom strategy
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                  Our team will reach out to schedule a discovery call
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                  We'll start generating qualified leads for your business
                </li>
              </ul>
            </div>
          </div>
          <Button onClick={onReset} variant="outline" className="border-primary/30 hover:shadow-glow">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Submit Another Form
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};


