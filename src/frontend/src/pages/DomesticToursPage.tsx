import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import { Check, MapPin } from "lucide-react";

const domesticTourPackages = [
  {
    id: "cordelia",
    title: "Cordelia Cruise Tour",
    subtitle: "1 Night Stay – Chennai at Sea",
    image:
      "/assets/uploads/turquoise_cruise_to_paradise_instagram_post_2-019d2ee5-7ab2-761c-982d-2114012b5bf1-1.png",
  },
  {
    id: "kumbhmela",
    title: "Maha Kumbhmela Yatra",
    subtitle: "Varanasi • Prayagraj • Ayodhya – 6 Days/5 Nights",
    image:
      "/assets/uploads/white_and_green_travel_to_asia_flyer_4-019d2ee5-7dc0-7088-b010-803b146ca6e2-2.png",
  },
  {
    id: "chardham",
    title: "Saraswathi Nadhi Pushkaralu & Chardham Yatra",
    subtitle: "Badrinath • Kedarnath • Gangotri • Yamunotri – 14 Days",
    image:
      "/assets/uploads/white_blue_modern_holidays_traveling_promo_instagram_post_3-019d2ee5-8078-7547-8846-48ea0b9138cb-3.png",
  },
  {
    id: "papikondalu",
    title: "Papikondalu & Badrachalam Tour",
    subtitle: "Vizag to Vizag – Boat, Temples & Nature",
    image:
      "/assets/uploads/city_tour_and_trip_organizer_traveling_agent_flyer_3-019d2ee5-81df-72c0-bf0a-bab2f54edac0-5.png",
  },
  {
    id: "goa",
    title: "Wonderful Goa Tour",
    subtitle: "3 Nights/4 Days – North & South Goa",
    image:
      "/assets/uploads/city_tour_and_trip_organizer_traveling_agent_flyer_2-019d2ee5-8426-749b-b2f8-d8b89bcebde4-7.png",
  },
  {
    id: "yamuna",
    title: "Yamuna Nadhi Pushkaralu",
    subtitle: "Mathura • Vrindavan • Agra • Delhi – 4 Nights/5 Days",
    image:
      "/assets/uploads/green_and_grey_modern_japan_travel_package_promo_flyer_3-019d2ee5-8654-7481-998e-282f216d6dd5-8.png",
  },
];

const pilgrimageDestinations = [
  "Char Dham Yatra",
  "Varanasi",
  "Tirupati",
  "Shirdi",
  "Rameshwaram",
  "Ayodhya",
  "Vaishno Devi",
];

const leisureDestinations = [
  "Kerala",
  "Kashmir",
  "Rajasthan",
  "Goa",
  "Himachal Pradesh",
  "Andaman & Nicobar",
];

const features = [
  "Comfortable travel",
  "Well-planned itineraries",
  "Experienced coordination",
];

export default function DomesticToursPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-brand-orange/10 via-brand-coral/5 to-background py-16 md:py-20">
        <div className="container px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Domestic Tours
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Explore the spiritual and natural beauty of India with our carefully
            curated tour packages
          </p>
        </div>
      </section>

      {/* Tour Package Images Grid */}
      <section className="py-16 md:py-20">
        <div className="container px-4">
          <h2 className="mb-8 text-center text-3xl font-bold text-foreground">
            Our Tour Packages
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {domesticTourPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="group overflow-hidden rounded-xl border border-border/50 shadow-md transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="bg-background p-4">
                  <h3 className="font-semibold text-foreground">{pkg.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {pkg.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pilgrimage & Leisure Destinations */}
      <section className="bg-muted/30 py-16 md:py-20">
        <div className="container px-4">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Pilgrimage */}
            <div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">
                Pilgrimage Tours
              </h2>
              <p className="mb-4 text-muted-foreground">
                Spiritually enriching pilgrim tours with complete travel
                planning and assistance.
              </p>
              <div className="mb-4 space-y-2">
                {features.map((f) => (
                  <div key={f} className="flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange/10">
                      <Check className="h-4 w-4 text-brand-orange" />
                    </div>
                    <span className="text-sm text-foreground">{f}</span>
                  </div>
                ))}
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {pilgrimageDestinations.map((d) => (
                  <Card key={d} className="border-border/50">
                    <CardContent className="flex items-center gap-2 p-3">
                      <MapPin className="h-4 w-4 flex-shrink-0 text-brand-orange" />
                      <span className="text-sm font-medium">{d}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            {/* Leisure */}
            <div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">
                Leisure Tours
              </h2>
              <p className="mb-4 text-muted-foreground">
                Holiday packages perfect for families, couples, and groups.
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {leisureDestinations.map((d) => (
                  <Card key={d} className="border-border/50">
                    <CardContent className="flex items-center gap-2 p-3">
                      <MapPin className="h-4 w-4 flex-shrink-0 text-brand-orange" />
                      <span className="text-sm font-medium">{d}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20">
        <div className="container px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">
            Plan Your Domestic Tour
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            Ready to explore India? Contact us to customize your perfect
            domestic tour package.
          </p>
          <Button
            size="lg"
            className="bg-brand-orange text-white hover:bg-brand-coral"
            onClick={() => navigate({ to: "/contact" })}
          >
            Get a Custom Quote
          </Button>
        </div>
      </section>
    </div>
  );
}
