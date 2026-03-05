import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const { t } = useTranslation();
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setHidden(currentY > lastScrollY && currentY > 100);
      setLastScrollY(currentY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const links = [
    { id: "home", label: t("nav.home") },
    { id: "services", label: t("nav.services") },
    { id: "projects", label: t("nav.projects") },
    { id: "contact", label: t("nav.contact") },
  ];

  return (
    <>
      <nav
        className="fixed top-0 w-full z-[1000] py-4 transition-transform duration-300"
        style={{
          background: "rgba(10, 10, 15, 0.8)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(0, 255, 255, 0.1)",
          transform: hidden ? "translateY(-100%)" : "translateY(0)",
        }}
      >
        <div className="max-w-[1400px] mx-auto flex justify-between items-center px-8">
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); scrollTo("home"); }}
            className="text-2xl font-extrabold relative logo-glow"
            style={{
              background: "linear-gradient(135deg, var(--primary), var(--secondary), var(--tertiary))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            CODIFYDZ
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8 list-none">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className="nav-link-hover font-medium hover:text-white transition-all hover:-translate-y-0.5"
                  style={{ color: "var(--text-gray)" }}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <button
              className="hamburger"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id)}
            className="text-2xl font-bold text-white hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer"
          >
            {link.label}
          </button>
        ))}
      </div>
    </>
  );
}
