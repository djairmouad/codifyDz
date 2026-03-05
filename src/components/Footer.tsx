import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer
      className="pt-16 pb-8 relative"
      style={{
        background: "var(--darker)",
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3
              className="text-2xl font-extrabold mb-4"
              style={{
                background: "linear-gradient(135deg, var(--primary), var(--secondary))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              CODIFYDZ
            </h3>
            <p className="leading-relaxed mb-8" style={{ color: "var(--text-gray)" }}>
              {t("footer.brand")}
            </p>
            <div className="flex gap-4">
              {["📧", "💼", "🐙", "📱"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-12 h-12 rounded-full flex items-center justify-center text-base transition-all hover:-translate-y-1"
                  style={{
                    background: "var(--glass)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "var(--primary)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--primary)";
                    (e.currentTarget as HTMLElement).style.color = "var(--dark)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--glass)";
                    (e.currentTarget as HTMLElement).style.color = "var(--primary)";
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">{t("footer.services")}</h4>
            <ul className="space-y-3">
              {[t("footer.webDev"), t("footer.mobileApps"), t("footer.aiIntegration"), t("footer.cloudSolutions")].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="transition-colors hover:text-cyan-400"
                      style={{ color: "var(--text-gray)" }}
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-white font-semibold mb-6">{t("footer.industries")}</h4>
            <ul className="space-y-3">
              {[t("footer.fintech"), t("footer.healthtech"), t("footer.ecommerce"), t("footer.web3")].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors hover:text-cyan-400"
                    style={{ color: "var(--text-gray)" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-6">{t("footer.company")}</h4>
            <ul className="space-y-3">
              {[t("footer.about"), t("footer.careers"), t("footer.blog"), t("footer.contactUs")].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors hover:text-cyan-400"
                    style={{ color: "var(--text-gray)" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="text-center pt-8"
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            color: "var(--text-gray)",
          }}
        >
          <p>{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
