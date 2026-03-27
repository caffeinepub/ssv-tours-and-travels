import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Domestic Tours", path: "/domestic-tours" },
    { label: "International Tours", path: "/international-tours" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact", path: "/contact" },
  ];

  const handleNavClick = (path: string) => {
    setIsOpen(false);
    navigate({ to: path });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center">
          <img
            src="/assets/uploads/logo-019d2f1f-f384-745a-8b7e-60c6d7066709-1.png"
            alt="SSV Tours & Travels"
            className="h-14 w-auto md:h-16"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center md:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-brand-orange"
              activeProps={{
                className: "text-brand-orange",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="h-11 w-11">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] sm:w-[320px]">
            <div className="flex flex-col gap-6 pt-8">
              <img
                src="/assets/uploads/logo-019d2f1f-f384-745a-8b7e-60c6d7066709-1.png"
                alt="SSV Tours & Travels"
                className="h-12 w-auto"
              />
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.path}
                    onClick={() => handleNavClick(link.path)}
                    className="text-left text-base font-medium text-foreground/80 transition-colors hover:text-brand-orange active:text-brand-orange"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
