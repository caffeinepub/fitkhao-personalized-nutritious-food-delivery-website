import { Card, CardContent } from '@/components/ui/card';

const trustPoints = [
  {
    title: 'Designed by Nutritionists',
    description: 'Every meal plan is crafted by certified nutrition experts',
    icon: '/assets/generated/trust-nutritionist.dim_64x64.png',
  },
  {
    title: 'Hygienic Central Kitchen',
    description: 'State-of-the-art facility with strict quality standards',
    icon: '/assets/generated/trust-kitchen.dim_64x64.png',
  },
  {
    title: 'Health-Focused Subscription',
    description: 'Consistent delivery for sustainable lifestyle changes',
    icon: '/assets/generated/trust-subscription.dim_64x64.png',
  },
  {
    title: 'Made for Indian Bodies',
    description: 'Tailored nutrition for Indian lifestyles and preferences',
    icon: '/assets/generated/trust-indian.dim_64x64.png',
  },
];

export function TrustSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Why Trust FitKhao
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built on the foundation of quality, expertise, and commitment to your health
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {trustPoints.map((point, index) => (
              <Card
                key={index}
                className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <img
                        src={point.icon}
                        alt={point.title}
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{point.title}</h3>
                  <p className="text-sm text-muted-foreground">{point.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

