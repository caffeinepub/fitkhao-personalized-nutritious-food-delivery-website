import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Check } from 'lucide-react';

const plans = [
  {
    name: '7 Days Trial',
    price: '₹2,499',
    description: 'Experience FitKhao',
    features: [
      'Personalized meal assessment',
      'Nutritionist consultation',
      'Fresh daily meals for 7 days',
      'Customized to your goals',
      'Hygienic kitchen preparation',
    ],
    highlighted: false,
  },
  {
    name: '1 Month Subscription',
    price: '₹7,999',
    description: 'Full health journey',
    features: [
      'Complete nutritional planning',
      'Ongoing nutritionist support',
      'Fresh daily meals for 30 days',
      'Continuous meal optimization',
      'Progress tracking & adjustments',
      'Long-term habit building',
    ],
    highlighted: true,
  },
];

export function Plans() {
  return (
    <section id="plans" className="py-16 lg:py-24 bg-secondary/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Plans & Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your health transformation journey
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative overflow-hidden ${
                plan.highlighted
                  ? 'border-2 border-primary shadow-xl scale-105'
                  : 'border-2'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-sm font-semibold rounded-bl-lg">
                  Popular
                </div>
              )}
              
              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-2xl lg:text-3xl mb-2">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-base">
                  {plan.description}
                </CardDescription>
                <div className="mt-6">
                  <span className="text-5xl lg:text-6xl font-bold text-primary">
                    {plan.price}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="space-y-6 pb-8">
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                      </div>
                      <span className="text-sm lg:text-base">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  size="lg"
                  className="w-full font-semibold"
                  variant={plan.highlighted ? 'default' : 'outline'}
                >
                  Choose Your Plan
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

