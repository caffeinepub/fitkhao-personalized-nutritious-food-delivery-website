import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { SiGoogleplay, SiApple } from 'react-icons/si';

export function FinalCTA() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6 text-balance">
            Your Health Deserves a Plan.
          </h2>
          
          <p className="text-lg lg:text-xl text-muted-foreground mb-10 lg:mb-12 max-w-2xl mx-auto">
            Start your personalized nutrition journey today with FitKhao
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              onClick={() => scrollToSection('#plans')}
              className="text-base sm:text-lg px-8 py-6 font-semibold group"
            >
              Start Your FitKhao Journey
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Download Our App Now
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                variant="outline"
                size="lg"
                className="min-w-[200px] font-semibold"
              >
                <SiGoogleplay className="mr-2 h-5 w-5" />
                Google Play
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="min-w-[200px] font-semibold"
              >
                <SiApple className="mr-2 h-5 w-5" />
                App Store
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

