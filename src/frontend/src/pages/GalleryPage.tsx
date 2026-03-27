import { X } from "lucide-react";
import { useState } from "react";

const galleryImages = [
  {
    src: "/assets/uploads/whatsapp_image_2026-03-27_at_4.35.23_pm-019d2f02-6fbf-77c3-ac51-53180f065f82-1.jpeg",
    caption: "International Tour Group",
  },
  {
    src: "/assets/uploads/whatsapp_image_2026-03-27_at_4.27.22_pm-019d2f02-70b3-720b-8be2-171cb15628c6-2.jpeg",
    caption: "Tour Group at Hotel Krishna Palace",
  },
  {
    src: "/assets/uploads/whatsapp_image_2026-03-27_at_4.35.22_pm-019d2f02-7181-750e-9783-7b8f2d479ce5-3.jpeg",
    caption: "Departure at the Airport",
  },
  {
    src: "/assets/uploads/img_20240428_060804-019d2f02-7158-708c-bb2d-84878b97c41a-4.jpg",
    caption: "Pilgrimage Tour Group",
  },
  {
    src: "/assets/uploads/whatsapp_image_2026-03-27_at_4.35.23pm-019d2f02-7176-706d-a04a-b34c0d553dcc-5.jpeg",
    caption: "International Trip - Airport Send-off",
  },
  {
    src: "/assets/uploads/whatsapp_image_2026-03-27_at_4.27.22_pm-019d2f02-7191-74df-a5d6-d99b30cc9d5d-6.jpeg",
    caption: "Ladies Pilgrimage Tour",
  },
  {
    src: "/assets/uploads/img_20250312_081431-019d2f02-72ad-75cb-8fe5-e660a26358b9-7.jpg",
    caption: "Temple Tour - Beach Visit",
  },
];

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-brand-orange/10 via-brand-coral/5 to-background py-16 md:py-20">
        <div className="container px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Our Travel Memories
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A glimpse of our journeys, happy travelers, and unforgettable
            moments from our tours.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <span className="rounded-full bg-brand-orange/10 px-4 py-2 text-sm font-medium text-brand-orange">
              Pilgrimage Tours
            </span>
            <span className="rounded-full bg-brand-orange/10 px-4 py-2 text-sm font-medium text-brand-orange">
              Leisure Holidays
            </span>
            <span className="rounded-full bg-brand-orange/10 px-4 py-2 text-sm font-medium text-brand-orange">
              International Trips
            </span>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-20">
        <div className="container px-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((img, i) => (
              <button
                key={img.src}
                type="button"
                className="group relative cursor-pointer overflow-hidden rounded-xl shadow-md transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl"
                onClick={() => setLightbox(i)}
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-sm font-medium text-white">
                    {img.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <button
            type="button"
            className="absolute inset-0 w-full h-full"
            aria-label="Close lightbox"
            onClick={() => setLightbox(null)}
          />
          <button
            type="button"
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setLightbox(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={galleryImages[lightbox].src}
            alt={galleryImages[lightbox].caption}
            className="relative z-10 max-h-[90vh] max-w-full rounded-lg object-contain shadow-2xl"
          />
          <p className="absolute bottom-6 left-0 right-0 z-10 text-center text-sm text-white/80">
            {galleryImages[lightbox].caption}
          </p>
        </div>
      )}

      {/* Info Section */}
      <section className="bg-muted/30 py-12">
        <div className="container px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Have photos from your SSV Tours experience? We'd love to feature
            them! Contact us to share your memories.
          </p>
        </div>
      </section>
    </div>
  );
}
