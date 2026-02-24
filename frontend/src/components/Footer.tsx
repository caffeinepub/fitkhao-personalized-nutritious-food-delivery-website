import { SiInstagram, SiFacebook } from 'react-icons/si';
import { Mail, Heart } from 'lucide-react';

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-card border-t">
      <div className="container px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-2">
              <img
                src="/assets/Frame 12.png"
                alt="FitKhao Logo"
                className="h-10 w-auto"
              />
              <span className="text-base font-medium text-foreground/90">
                FitKhao, Fit Raho
              </span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Transforming lives through personalized nutrition and consistent healthy eating habits.
              Your journey to better health starts with the right food, delivered fresh daily.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('#how-it-works')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('#plans')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Plans
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('#nutritionist')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Nutritionist
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('#locations')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Locations
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <div className="space-y-4">
              <a
                href="mailto:fitkhao@gmail.com"
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>fitkhao@gmail.com</span>
              </a>
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="Instagram"
                >
                  <SiInstagram className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="Facebook"
                >
                  <SiFacebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center flex-wrap gap-1">
            © 2025 FitKhao. Built with{' '}
            <Heart className="w-4 h-4 text-primary fill-primary inline-block" />{' '}
            using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
