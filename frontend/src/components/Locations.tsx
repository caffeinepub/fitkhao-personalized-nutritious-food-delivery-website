import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Clock } from 'lucide-react';

const locations = [
  {
    name: 'Chandannagar',
    status: 'live',
    icon: '/assets/generated/location-active.dim_32x32.png',
  },
  {
    name: 'Kolkata – Newtown',
    status: 'coming',
    icon: '/assets/generated/location-coming.dim_32x32.png',
  },
  {
    name: 'Kolkata – Ruby',
    status: 'coming',
    icon: '/assets/generated/location-coming.dim_32x32.png',
  },
];

export function Locations() {
  return (
    <section id="locations" className="py-16 lg:py-24 bg-secondary/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Locations & Expansion
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Currently serving and expanding to bring healthy meals closer to you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {locations.map((location, index) => (
              <Card
                key={index}
                className={`border-2 transition-all duration-300 hover:shadow-lg ${
                  location.status === 'live'
                    ? 'border-primary/50 bg-primary/5'
                    : 'border-border'
                }`}
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center border-2 border-primary/20">
                      <img
                        src={location.icon}
                        alt={location.name}
                        className="w-8 h-8 object-contain"
                      />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-2">{location.name}</h3>

                  {location.status === 'live' ? (
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                      <MapPin className="w-4 h-4" />
                      <span>Live Now</span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm font-semibold">
                      <Clock className="w-4 h-4" />
                      <span>Coming Soon</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

