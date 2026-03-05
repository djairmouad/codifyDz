import { useTranslation } from "react-i18next";
import { useScrollAnimation } from "./useScrollAnimation";

export default function Projects() {
  const { t } = useTranslation();
  const ref = useScrollAnimation();

  const featuredProjects = [
    {
      title: t("projectsSection.eventzone.title"),
      desc: t("projectsSection.eventzone.desc"),
      link: "https://www.eventzone.pro/en",
      linkText: t("projectsSection.eventzone.link"),
      video: "./videos/eventzone.mp4",
      tech: [
        { label: "Next.js", color: "#00d4ff" },
        { label: "Tailwind CSS", color: "#38bdf8" },
        { label: "TypeScript", color: "#3178c6" },
        { label: "Node.js", color: "#68a063" },
        { label: "Express.js", color: "#f0db4f" },
        { label: "MongoDB", color: "#4db33d" },
      ],
    },
    {
      title: t("projectsSection.pharmodz.title"),
      desc: t("projectsSection.pharmodz.desc"),
      link: "https://pharmodz.com/",
      linkText: t("projectsSection.pharmodz.link"),
      video: "./videos/pharmodz.mp4",
      tech: [
        { label: "React.js", color: "#61dafb" },
        { label: "TypeScript", color: "#3178c6" },
        { label: "Tailwind CSS", color: "#38bdf8" },
        { label: "Node.js", color: "#68a063" },
        { label: "Express.js", color: "#f0db4f" },
        { label: "MongoDB", color: "#4db33d" },
      ],
    },
  ];

  const otherProjects = [
    {
      title: t("projectsSection.project1.title"),
      desc: t("projectsSection.project1.desc"),
      link: "https://hackathon.dz/",
      linkText: t("projectsSection.project1.link"),
      video: "./videos/hackathon.mp4",
      tech: ["React", "Node.js", "REST", "SQL"],
      slideDir: "slide-left",
    },
    {
      title: t("projectsSection.project2.title"),
      desc: t("projectsSection.project2.desc"),
      link: "https://www.elbahth.dz/",
      linkText: t("projectsSection.project2.link"),
      video: "./videos/elbahth.mp4",
      tech: ["Node.js", "Reactjs", "MongoDB", "REST", "IPFS"],
      slideDir: "slide-right",
    },
    {
      title: t("projectsSection.project3.title"),
      desc: t("projectsSection.project3.desc"),
      link: "#",
      linkText: t("projectsSection.project3.link"),
      video: "./videos/chatapp.mp4",
      tech: ["Node.js", "TailwindCSS", "Socket.io", "WEBRTC"],
      slideDir: "slide-left",
    },
    {
      title: t("projectsSection.project4.title"),
      desc: t("projectsSection.project4.desc"),
      link: "#",
      linkText: t("projectsSection.project4.link"),
      video: "./videos/plastic2.mp4",
      tech: ["Node.js", "Vanilla.js", "TailwindCSS", "Leaflet", "MongoDB"],
      slideDir: "slide-right",
    },
    {
      title: t("projectsSection.project5.title"),
      desc: t("projectsSection.project5.desc"),
      link: "#",
      linkText: t("projectsSection.project5.link"),
      video: "./videos/mychoice.mp4",
      tech: ["PHP", "AJAX", "MySQL", "TCPDF", "phpSpreadSheet"],
      slideDir: "slide-right",
    },
  ];

  return (
    <section className="py-20 relative" id="projects" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-24 animate-on-scroll">
          <div className="text-sm font-semibold uppercase tracking-[2px] mb-4" style={{ color: "var(--primary)" }}>
            {t("projectsSection.subtitle")}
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
            {t("projectsSection.title")}
          </h2>
          <p className="text-lg max-w-[600px] mx-auto leading-relaxed" style={{ color: "var(--text-gray)" }}>
            {t("projectsSection.description")}
          </p>
        </div>

        {/* ============ FEATURED PROJECTS (EventZone & PharmoDZ) ============ */}
        <div className="flex flex-col gap-16 mb-20">
          {featuredProjects.map((project, i) => (
            <div
              key={i}
              className={`animate-on-scroll ${i % 2 === 0 ? "slide-left" : "slide-right"} rounded-[2rem] overflow-hidden transition-all duration-500 hover:shadow-[0_0_80px_rgba(0,255,255,0.15)]`}
              style={{
                background: "linear-gradient(135deg, rgba(0, 255, 255, 0.03), rgba(128, 0, 255, 0.03))",
                border: "1px solid rgba(0, 255, 255, 0.15)",
              }}
            >
              <div className={`grid grid-cols-1 lg:grid-cols-2 ${i % 2 !== 0 ? "lg:[direction:rtl]" : ""}`}>
                {/* Big Video Section */}
                <div className="relative group">
                  <div className="relative overflow-hidden" style={{ minHeight: "420px" }}>
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full absolute inset-0 object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ minHeight: "420px" }}
                    >
                      <source src={project.video} type="video/mp4" />
                    </video>
                    {/* Subtle overlay */}
                    <div
                      className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-0"
                      style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.15), rgba(0,0,0,0.05))" }}
                    />
                    {/* Play indicator */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 opacity-60">
                      <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-white text-xs font-medium tracking-wider uppercase">Live Preview</span>
                    </div>
                  </div>
                </div>

                {/* Info Section */}
                <div className={`p-10 lg:p-14 flex flex-col justify-center ${i % 2 !== 0 ? "lg:[direction:ltr] [dir=rtl] &:lg:[direction:rtl]" : ""}`} style={{ direction: document.documentElement.dir === "rtl" ? "rtl" : "ltr" }}>
                  {/* Featured badge */}
                  <div className="inline-flex items-center gap-2 mb-6 self-start">
                    <span
                      className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
                      style={{
                        background: "linear-gradient(135deg, var(--primary), var(--secondary))",
                        color: "var(--dark)",
                      }}
                    >
                      ★ Featured
                    </span>
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-extrabold mb-5 text-white leading-tight">
                    {project.title}
                  </h3>

                  <p className="text-base leading-relaxed mb-8" style={{ color: "#c9d6df" }}>
                    {project.desc}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2.5 mb-10">
                    {project.tech.map((tag) => (
                      <span
                        key={tag.label}
                        className="px-4 py-2 rounded-full text-sm font-semibold transition-all hover:scale-105"
                        style={{
                          background: `${tag.color}15`,
                          color: tag.color,
                          border: `1px solid ${tag.color}40`,
                        }}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-bold text-base transition-all hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(0,255,255,0.3)] self-start"
                    style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary))", color: "var(--dark)" }}
                  >
                    {project.linkText}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ============ OTHER PROJECTS (smaller cards) ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10">
          {otherProjects.map((project, i) => (
            <div
              key={i}
              className={`project-card animate-on-scroll ${project.slideDir} rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)]`}
              style={{
                background: "#0b233b",
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.4)",
              }}
            >
              {/* Video */}
              <div
                className="h-[260px] relative overflow-hidden flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary), var(--tertiary))" }}
              >
                <video autoPlay muted loop playsInline className="w-full h-full object-cover rounded-lg">
                  <source src={project.video} type="video/mp4" />
                </video>
                <div className="absolute inset-0" style={{ background: "rgba(0, 0, 0, 0.35)" }} />
              </div>

              {/* Info */}
              <div className="p-10">
                <h3 className="text-xl font-bold mb-4 text-white">{project.title}</h3>
                <p className="leading-relaxed mb-8 text-base" style={{ color: "#c9d6df" }}>
                  {project.desc}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full text-sm font-medium text-white transition-all hover:bg-white/20"
                      style={{
                        background: "rgba(255, 255, 255, 0.08)",
                        border: "1px solid rgba(255, 255, 255, 0.15)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target={project.link !== "#" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-block mt-4 px-5 py-3 rounded-full text-white font-semibold text-sm transition-all hover:-translate-y-0.5"
                  style={{ background: "linear-gradient(135deg, #2575fc, #6a11cb)" }}
                >
                  {project.linkText}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
