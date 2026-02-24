import { Check } from 'lucide-react';

const features = [
  'Nutritionist-curated meals',
  'Personalized, not generic',
  'Central hygienic kitchen',
  'Subscription-based discipline',
  'Long-term habit building',
  'Consistent health results',
];

export function WhyFitKhao() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Why Choose FitKhao
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience lifestyle transformation through consistency and professional guidance
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 p-6 rounded-lg bg-card border hover:border-primary/50 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-lg">{feature}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 lg:mt-16 p-8 lg:p-12 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20">
            <p className="text-lg lg:text-xl text-center font-medium text-balance">
              At FitKhao, we don't just deliver meals—we deliver a{' '}
              <span className="text-primary font-bold">lifestyle transformation</span>{' '}
              built on consistency, professional guidance, and personalized care for your unique health journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

