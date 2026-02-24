import { Card, CardContent } from '@/components/ui/card';
import { Award } from 'lucide-react';

export function NutritionExpert() {
  return (
    <section id="nutritionist" className="py-16 lg:py-24">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Meet Our Nutrition Expert
            </h2>
          </div>

          <Card className="border-2 hover:border-primary/50 transition-all duration-300 shadow-lg">
            <CardContent className="p-8 lg:p-12">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="relative">
                    <img
                      src="/assets/generated/dr-kalyani.dim_200x200.png"
                      alt="Dr. Kalyani Ghosh"
                      className="w-40 h-40 lg:w-48 lg:h-48 rounded-full object-cover border-4 border-primary/20"
                    />
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                      <Award className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl lg:text-3xl font-bold mb-2">
                    Dr. Kalyani Ghosh
                  </h3>
                  <p className="text-lg text-primary font-semibold mb-4">
                    M.Sc (Nutrition), PhD
                  </p>
                  <p className="text-base lg:text-lg text-muted-foreground leading-relaxed mb-6">
                    Every meal at FitKhao is designed under professional nutritional guidance.
                    With years of experience in personalized nutrition and wellness, Dr. Ghosh
                    ensures that each meal plan is scientifically crafted to meet your unique
                    health goals and dietary requirements.
                  </p>
                  <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium">
                    <Award className="w-4 h-4" />
                    <span>Certified Nutritionist</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

