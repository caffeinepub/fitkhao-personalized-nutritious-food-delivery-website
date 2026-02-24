import { Card, CardContent } from '@/components/ui/card';

const steps = [
  {
    number: '01',
    title: 'Tell Us About You',
    description: 'Share your BMI, age, health goals, and any specific health conditions.',
    image: '/assets/generated/step1-assessment.dim_64x64.png',
  },
  {
    number: '02',
    title: 'Nutritionist Designs Your Plan',
    description: 'Our certified nutritionists create fully customized meal plans just for you.',
    image: '/assets/generated/step2-nutrition.dim_64x64.png',
  },
  {
    number: '03',
    title: 'Fresh Meals Delivered Daily',
    description: 'Meals cooked in-house in our hygienic kitchen and delivered fresh next day.',
    image: '/assets/generated/step3-delivery.dim_64x64.png',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-secondary/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            How FitKhao Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to transform your health journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="h-full border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6 lg:p-8 text-center">
                  <div className="mb-6 flex justify-center">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                        <img
                          src={step.image}
                          alt={step.title}
                          className="w-12 h-12 object-contain"
                        />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        {step.number}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>

              {/* Connector Arrow (Desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-8 transform -translate-y-1/2 text-primary/30">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

