import { GlitchText } from "@/components/glitch-text";
import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BrandLogo } from "@/components/brand-logo";
import { contact } from "@/lib/lace-content";
import { navigation } from "@/lib/site";
import { navbarVisible, updateNavbarScroll } from "@/lib/navbar-scroll";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });
  const [scroll, setScroll] = useState({ position: 0, hidden: false });
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    let state = { position: window.scrollY, anchor: window.scrollY, direction: 0, hidden: false };
    setScroll({ position: state.position, hidden: false });
    const update = () => {
      const next = updateNavbarScroll(state, window.scrollY);
      if (next.hidden !== state.hidden || next.position > 24 !== state.position > 24)
        setScroll({ position: next.position, hidden: next.hidden });
      state = next;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);
  const visible = navbarVisible({ homepage: pathname === "/", ...scroll, menuOpen: open, focused });
  return (
    <header
      className={`site-navbar fixed inset-x-0 top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl ${visible ? "is-visible" : ""}`}
      inert={!visible}
      aria-hidden={!visible}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="site-container grid h-22 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 xl:flex xl:justify-between">
        <Link
          to="/"
          aria-label="LAĆE — početna"
          className="min-w-0 w-fit focus-visible:outline-2 focus-visible:outline-primary"
        >
          <BrandLogo navigation />
        </Link>
        <nav aria-label="Glavna navigacija" className="hidden items-center gap-6 xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-foreground after:scale-x-100" }}
              inactiveProps={{ className: "text-muted-foreground after:scale-x-0" }}
              className="nav-link relative py-3 text-[13px] transition-colors hover:text-foreground after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-primary after:transition-transform"
            >
              <GlitchText>{item.label}</GlitchText>
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <Button
            asChild
            variant="ghost"
            size="icon"
            title="Pozovite: 060 463 1539"
            className="hidden sm:inline-flex"
          >
            <a href={contact.tel} aria-label="Pozovite: 060 463 1539">
              <Phone />
            </a>
          </Button>
          <Button asChild className="glitch-cta h-11 rounded-lg px-4 text-xs sm:px-5">
            <Link to="/kontakt">
              <GlitchText intensity="cta">Kontaktirajte nas</GlitchText> <ArrowUpRight />
            </Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-11 xl:hidden"
                aria-label="Otvori meni"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="flex w-full flex-col overflow-y-auto bg-secondary px-7 pt-16 sm:max-w-md">
              <SheetTitle className="text-left">
                <BrandLogo navigation className="size-20" />
              </SheetTitle>
              <SheetDescription className="text-left">Farma · Tešica, Srbija</SheetDescription>
              <nav aria-label="Mobilna navigacija" className="mt-8 flex flex-col">
                {navigation.map((item, index) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: true }}
                    activeProps={{ className: "text-primary" }}
                    inactiveProps={{ className: "text-foreground" }}
                    className="flex min-h-14 items-center justify-between border-b border-border py-3 font-display text-xl"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-muted-foreground">0{index + 1}</span>
                  </Link>
                ))}
              </nav>
              <Button asChild className="glitch-cta mt-6 h-12">
                <Link to="/kontakt" onClick={() => setOpen(false)}>
                  Kontaktirajte nas <ArrowUpRight />
                </Link>
              </Button>
              <div className="mt-auto space-y-3 pt-8 text-xs text-muted-foreground">
                <a className="block text-foreground" href={contact.tel}>
                  {contact.phone}
                </a>
                <a className="block break-all" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
                <p>{contact.address}</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
