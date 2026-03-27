import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { MapPin, Plane } from "lucide-react";

const internationalTourPackages = [
  {
    id: "nepal",
    title: "Nepal & Yamuna Nadhi Pushkaralu",
    subtitle: "Nepal • Mathura • Mukthinath – 13 Days/12 Nights",
    image:
      "/assets/uploads/brown_and_white_modern_dubai_tour_and_travel_promotion_instagram_post_6-019d2ee5-80b8-7149-a53a-5e6ff79e316e-4.png",
    region: "Asia",
  },
  {
    id: "bangkok",
    title: "Bangkok & Pattaya",
    subtitle: "Thailand – 5 Days/4 Nights | On Arrival Visa",
    image:
      "/assets/uploads/blue_and_white_modern_travel_agent_flyer_portrait_2-019d2ee5-8274-75e8-b15c-43b27eaed33b-6.png",
    region: "Asia",
  },
  {
    id: "singapore",
    title: "Singapore & Malaysia",
    subtitle: "6 Days/5 Nights | Twin Tower, Universal Studios & more",
    image:
      "/assets/uploads/white_and_blue_modern_tours_and_travels_agency_promotion_flyer_3-019d2ee5-875f-76f1-a1a3-6fcdc8453ce1-9.png",
    region: "Asia",
  },
  {
    id: "dubai-abudhabi",
    title: "Dubai & Abu Dhabi Tour",
    subtitle:
      "6 Days & 5 Nights | Miracle Garden, Burj Khalifa, Museum of the Future & more",
    image: "/assets/uploads/dubai-019d2f1a-658e-72a9-9509-17f0e8c14612-1.png",
    region: "Middle East",
  },
];

const tourInclusions = [
  "Sightseeing",
  "Hotels",
  "Transfers",
  "Guided experiences",
];

const asiaDestinations = [
  "Sri Lanka",
  "Nepal",
  "Malaysia",
  "Thailand (Bangkok)",
  "Singapore",
  "Cambodia",
];

const middleEastDestinations = ["Dubai", "Abu Dhabi"];

export default function InternationalToursPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-brand-orange/10 via-brand-coral/5 to-background py-16 md:py-20">
        <div className="container px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            International Tours
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Discover amazing destinations across Asia and the Middle East with
            our expertly crafted international tour packages
          </p>
        </div>
      </section>

      {/* Tour Inclusions */}
      <section className="bg-muted/30 py-10">
        <div className="container px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 font-semibold text-foreground">
              All international tours include:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {tourInclusions.map((inclusion) => (
                <Badge
                  key={inclusion}
                  variant="secondary"
                  className="px-4 py-2 text-sm"
                >
                  {inclusion}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tour Package Images Grid */}
      <section className="py-16 md:py-20">
        <div className="container px-4">
          <h2 className="mb-8 text-center text-3xl font-bold text-foreground">
            Our International Packages
          </h2>
          <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {internationalTourPackages.map((pkg) => (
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
                  <div className="absolute right-3 top-3">
                    <Badge className="bg-brand-orange text-white">
                      {pkg.region}
                    </Badge>
                  </div>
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

      {/* Destination Highlights */}
      <section className="bg-muted/30 py-12">
        <div className="container px-4">
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-foreground">
                <Plane className="h-5 w-5 text-brand-orange" /> Asia
                Destinations
              </h3>
              <div className="grid gap-2">
                {asiaDestinations.map((d) => (
                  <div
                    key={d}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <MapPin className="h-4 w-4 flex-shrink-0 text-brand-orange" />
                    {d}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-foreground">
                <Plane className="h-5 w-5 text-brand-orange" /> Middle East
              </h3>
              <div className="grid gap-2">
                {middleEastDestinations.map((d) => (
                  <div
                    key={d}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <MapPin className="h-4 w-4 flex-shrink-0 text-brand-orange" />
                    {d}
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-lg border-2 border-dashed border-brand-orange/30 bg-brand-orange/5 p-4">
                <p className="text-sm font-medium text-foreground">
                  🌍 Europe Tours – Coming Soon
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-brand-orange to-brand-coral py-16 text-white md:py-20">
        <div className="container px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Ready for an International Adventure?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
            Contact us to plan your dream international vacation with customized
            itineraries.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-brand-orange hover:bg-gray-100"
            onClick={() => navigate({ to: "/contact" })}
          >
            Plan Your Trip
          </Button>
        </div>
      </section>
    </div>
  );
}
