import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logoTi from "@/assets/logo-ti.png";
import { BRAND } from "@/lib/brand";
import { trackCta } from "@/lib/track";
import { Facebook, Instagram } from "lucide-react";

const socialLinks = [
  { label: "GoGovCon on Facebook", href: BRAND.social.facebook, Icon: Facebook },
  { label: "GoGovCon on Instagram", href: BRAND.social.instagram, Icon: Instagram },
];

const navLinks = [
  { label: "About", href: "/about" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Services", href: "/#services" },
  { label: "Free Webinar", href: "/webinar" },
  { label: "Opportunity Reports", href: "/opportunity-reports" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Pages with a light top section keep the solid menu so links stay readable.
    const lightTop = ["/readiness-review", "/launch-kit", "/portal", "/opportunity-reports"].includes(location.pathname);
    const onScroll = () => setScrolled(lightTop || window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  const go = (e: React.MouseEvent, href: string) => {
    setMobileOpen(false);
    if (!href.includes("#")) return; // let <Link> handle plain routes

    e.preventDefault();
    const hash = href.slice(href.indexOf("#"));
    if (location.pathname === "/") {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/${hash}`);
    }
  };

  const linkClass = (mobile: boolean) =>
    mobile
      ? "block text-sm font-semibold uppercase tracking-wider text-foreground/80 hover:text-primary py-2"
      : `text-xs font-semibold uppercase tracking-wider transition-colors hover:text-primary ${
          scrolled ? "text-foreground/75" : "text-white/80"
        }`;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-card/95 backdrop-blur-md shadow-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <img src={logoTi} alt={`${BRAND.platform} logo`} className="h-14 w-14 rounded-lg" />
          <span className="leading-tight">
            <span
              className={`block font-display text-xl font-bold tracking-tight transition-colors ${
                scrolled ? "text-foreground" : "text-white"
              }`}
            >
              {BRAND.platform}
            </span>
            <span
              className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${
                scrolled ? "text-muted-foreground" : "text-white/60"
              }`}
            >
              Led by {BRAND.founder}
            </span>
          </span>
        </Link>

        <div className="hidden xl:flex items-center gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={(e) => go(e, link.href)}
              className={linkClass(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/naics"
            onClick={() => trackCta("nav-naics-report")}
            className="btn-gold text-xs px-6 py-3 rounded-md"
          >
            Free NAICS Report
          </Link>
          <div className="flex items-center gap-1">
            {socialLinks.map(({ label, href, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring ${scrolled ? "text-foreground/75" : "text-destructive-foreground/80"}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`xl:hidden p-2 min-h-11 min-w-11 ${scrolled ? "text-foreground" : "text-white"}`}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-card/95 backdrop-blur-md border-b border-border px-6 pb-6 pt-2 space-y-2">
          {navLinks.map((link) => (
            <Link key={link.href} to={link.href} onClick={(e) => go(e, link.href)} className={linkClass(true)}>
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-2 pt-2">
            {socialLinks.map(({ label, href, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border text-foreground/80 transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-3 pt-3">
            <Link
              to="/naics"
              onClick={() => {
                trackCta("nav-mobile-naics-report");
                setMobileOpen(false);
              }}
              className="btn-gold text-sm px-6 py-3 rounded-md text-center"
            >
              Free NAICS Report
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
