import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden" id="home">
      {/* Floating orbs */}
      <div
        className="floating-orb absolute top-[10%] left-[5%] w-[200px] h-[200px]"
        style={{ background: "radial-gradient(circle, var(--primary) 0%, transparent 70%)" }}
      />
      <div
        className="floating-orb absolute top-[60%] right-[10%] w-[150px] h-[150px]"
        style={{ background: "radial-gradient(circle, var(--secondary) 0%, transparent 70%)", animationDelay: "2s" }}
      />
      <div
        className="floating-orb absolute bottom-[20%] left-[15%] w-[100px] h-[100px]"
        style={{ background: "radial-gradient(circle, var(--tertiary) 0%, transparent 70%)", animationDelay: "4s" }}
      />

      <div className="text-center z-[2] max-w-[1000px] px-8">
        <div
          className="hero-subtitle-anim text-lg font-semibold uppercase tracking-[3px] mb-4"
          style={{ color: "var(--primary)" }}
        >
          {t("hero.subtitle")}
        </div>

        <h1
          className="hero-title-anim font-black leading-[0.9] mb-8 relative"
          style={{
            fontSize: "clamp(4rem, 12vw, 8rem)",
            background: "linear-gradient(135deg, var(--white) 0%, var(--primary) 25%, var(--secondary) 50%, var(--tertiary) 75%, var(--accent) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {t("hero.title")}
        </h1>

        <p
          className="hero-desc-anim text-xl mb-12 max-w-[600px] mx-auto leading-relaxed"
          style={{ color: "var(--text-gray)" }}
        >
          {t("hero.description")}
        </p>

        <div className="hero-cta-anim flex gap-8 justify-center flex-wrap">
          <button
            onClick={() => scrollTo("contact")}
            className="cta-shine px-10 py-5 rounded-full font-semibold text-lg transition-all hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,255,255,0.3)]"
            style={{
              background: "linear-gradient(135deg, var(--primary), var(--secondary))",
              color: "var(--dark)",
            }}
          >
            {t("hero.ctaPrimary")}
          </button>
          <button
            onClick={() => scrollTo("projects")}
            className="px-10 py-5 rounded-full font-semibold text-lg transition-all hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,255,255,0.2)]"
            style={{
              background: "var(--glass)",
              color: "var(--white)",
              border: "2px solid var(--primary)",
              backdropFilter: "blur(10px)",
            }}
          >
            {t("hero.ctaSecondary")}
          </button>
        </div>
      </div>
    </section>
  );
}
