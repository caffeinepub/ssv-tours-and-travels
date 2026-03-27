import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import { Award, MapPin, Shield, Users } from "lucide-react";

const features = [
  {
    id: "destinations",
    icon: MapPin,
    title: "Diverse Destinations",
    description: "From sacred pilgrimages to exotic international locations",
  },
  {
    id: "guidance",
    icon: Users,
    title: "Expert Guidance",
    description: "Experienced coordinators ensuring smooth travel experiences",
  },
  {
    id: "trust",
    icon: Award,
    title: "Years of Trust",
    description: "Hundreds of happy travelers across India and abroad",
  },
  {
    id: "safety",
    icon: Shield,
    title: "Safe & Comfortable",
    description: "Well-planned itineraries with safety as our priority",
  },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden bg-gradient-to-br from-brand-orange/10 via-brand-coral/5 to-background md:min-h-[700px]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url(/assets/generated/hero-bg.dim_1920x1080.png)",
          }}
        />
        <div className="container relative z-10 px-4 py-16 text-center md:py-24">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            SSV Tours and Travels
          </h1>
          <p className="mb-4 text-xl font-medium text-brand-orange md:text-2xl lg:text-3xl">
            Trusted Travel Experiences Across India & International Destinations
          </p>
          <p className="mx-auto mb-10 max-w-3xl text-base text-muted-foreground md:text-lg">
            SSV Tours and Travels is a customer-focused travel company offering
            pilgrimage and leisure tours across India and international
            destinations across Asia and the Middle East. With years of
            experience and hundreds of happy travelers, we specialize in
            well-planned group tours, family trips, and customized itineraries
            designed with comfort, safety, and unforgettable experiences in
            mind.
          </p>
          <div className="mb-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <MapPin className="h-5 w-5 text-brand-orange" />
              Serving India-based travelers & NRIs
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              className="bg-brand-orange text-white hover:bg-brand-coral"
              onClick={() => navigate({ to: "/domestic-tours" })}
            >
              Explore Domestic Tours
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white"
              onClick={() => navigate({ to: "/international-tours" })}
            >
              Explore International Tours
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate({ to: "/contact" })}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Why Travel with SSV?
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Travel with trust. Travel with SSV.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card
                key={feature.id}
                className="border-border/50 transition-shadow hover:shadow-lg"
              >
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-orange/10">
                    <feature.icon className="h-8 w-8 text-brand-orange" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-brand-orange to-brand-coral py-16 text-white md:py-20">
        <div className="container px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Ready to Start Your Journey?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
            Let us help you plan your next unforgettable travel experience.
            Contact us today for customized packages.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-brand-orange hover:bg-gray-100"
            onClick={() => navigate({ to: "/contact" })}
          >
            Get in Touch
          </Button>
        </div>
      </section>
    </div>
  );
}
