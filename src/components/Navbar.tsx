import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/data/siteConfig";

const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overFilm = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 text-foreground transition-colors duration-300 ${
        overFilm ? "bg-transparent" : "bg-background/90 backdrop-blur-lg"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link to="/" className="text-lg font-bold tracking-tight" style={{ fontStretch: "114%" }}>
          {SITE.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `border-b-2 py-1 text-base transition-colors ${
                  isActive
                    ? "border-primary text-foreground"
                    : "border-transparent text-foreground/80 hover:text-foreground"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-main min-h-10 px-4 py-2 text-base">
            Contact me
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="wrap border-t border-border pb-6 pt-2 lg:hidden">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `block py-3 text-lg font-semibold ${isActive ? "text-primary" : "text-foreground"}`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-main mt-3 w-full">
            Contact me
          </Link>
        </nav>
      )}
      <div aria-hidden className="progress absolute inset-x-0 bottom-0 h-[3px] origin-left bg-primary" />
    </header>
  );
};

export default Navbar;
