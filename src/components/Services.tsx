import { useTranslation } from "react-i18next";
import { useScrollAnimation } from "./useScrollAnimation";

const serviceIcons = ["⚡", "📱", "🧠", "🤖", "🚀", "🎨"];

export default function Services() {
  const { t } = useTranslation();
  const ref = useScrollAnimation();

  const services = [
    { icon: serviceIcons[0], title: t("services.webApps.title"), desc: t("services.webApps.desc") },
    { icon: serviceIcons[1], title: t("services.mobile.title"), desc: t("services.mobile.desc") },
    { icon: serviceIcons[2], title: t("services.ai.title"), desc: t("services.ai.desc") },
    { icon: serviceIcons[3], title: t("services.bots.title"), desc: t("services.bots.desc") },
    { icon: serviceIcons[4], title: t("services.deployment.title"), desc: t("services.deployment.desc") },
    { icon: serviceIcons[5], title: t("services.uiux.title"), desc: t("services.uiux.desc") },
  ];

  return (
    <section className="py-32 relative overflow-hidden" id="services" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-24 animate-on-scroll">
          <div className="text-sm font-semibold uppercase tracking-[2px] mb-4" style={{ color: "var(--primary)" }}>
            {t("services.subtitle")}
          </div>
          <h2
            className="font-extrabold mb-8"
            style={{
              fontSize: "clamp(3rem, 6vw, 5rem)",
              background: "linear-gradient(135deg, var(--white), var(--primary))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {t("services.title")}
          </h2>
          <p className="text-lg max-w-[600px] mx-auto leading-relaxed" style={{ color: "var(--text-gray)" }}>
            {t("services.description")}
          </p>
        </div>

        {/* Layout: grid + video */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 items-start">
          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="service-card-border animate-on-scroll relative rounded-[25px] p-10 transition-all duration-400 cursor-pointer hover:-translate-y-2.5 hover:shadow-[0_30px_60px_rgba(0,255,255,0.2)]"
                style={{
                  background: "var(--glass)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(0, 255, 255, 0.1)",
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                <div className="relative z-[2] flex flex-col h-full">
                  <div
                    className="w-20 h-20 rounded-[20px] flex items-center justify-center text-3xl mb-8 relative"
                    style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary))" }}
                  >
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-white">{service.title}</h3>
                  <p className="leading-relaxed flex-1" style={{ color: "var(--text-gray)" }}>
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Video */}
          <div className="sticky top-8 animate-on-scroll">
            <div
              className="video-container relative rounded-[20px] overflow-hidden"
              style={{
                boxShadow: "0 20px 40px rgba(0, 255, 255, 0.2)",
                border: "2px solid rgba(0, 255, 255, 0.3)",
              }}
            >
              <video
                autoPlay
                loop
                playsInline
                className="w-full min-h-[400px] object-cover block"
              >
                <source src="./videos/WEB MOAD DEV.mp4" type="video/mp4" />
              </video>
              <div className="video-overlay">
                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--primary)" }}>
                  {t("services.videoTitle")}
                </h3>
                <p className="text-white/90">{t("services.videoDesc")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
