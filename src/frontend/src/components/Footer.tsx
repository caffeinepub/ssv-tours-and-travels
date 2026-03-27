import { SiInstagram, SiYoutube } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "ssv-tours",
  );

  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Company Info */}
          <div className="space-y-4">
            <img
              src="/assets/uploads/logo-019d2f1f-f384-745a-8b7e-60c6d7066709-1.png"
              alt="SSV Tours & Travels"
              className="h-12 w-auto"
            />
            <p className="text-sm text-muted-foreground">
              Trusted travel experiences across India and international
              destinations. Serving travelers with care since years.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/domestic-tours"
                  className="text-muted-foreground transition-colors hover:text-brand-orange"
                >
                  Domestic Tours
                </a>
              </li>
              <li>
                <a
                  href="/international-tours"
                  className="text-muted-foreground transition-colors hover:text-brand-orange"
                >
                  International Tours
                </a>
              </li>
              <li>
                <a
                  href="/gallery"
                  className="text-muted-foreground transition-colors hover:text-brand-orange"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-muted-foreground transition-colors hover:text-brand-orange"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Connect With Us
            </h3>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/ssv_tours_and_travels?igsh=MWk2c25nZTcxcmdiOQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-brand-orange hover:text-white"
                aria-label="Instagram"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com/@ssvtoursandtravels?si=uWbLSObCuQXNusqM"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-brand-orange hover:text-white"
                aria-label="YouTube"
              >
                <SiYoutube className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              We also assist NRIs planning trips for family in India.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {currentYear} SSV Tours & Travels. All rights reserved. Built with
            ❤️ using{" "}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-orange transition-colors hover:text-brand-coral"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
