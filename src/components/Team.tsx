import { useTranslation } from "react-i18next";
import { useScrollAnimation } from "./useScrollAnimation";

export default function Team() {
  const { t } = useTranslation();
  const ref = useScrollAnimation();

  const members = [
    {
      initials: "BY",
      name: t("team.member1.name"),
      role: t("team.member1.role"),
      bio: t("team.member1.bio"),
      link: "https://blaha-yacine-portfolio.netlify.app/",
    },
    {
      initials: "DM",
      name: t("team.member2.name"),
      role: t("team.member2.role"),
      bio: t("team.member2.bio"),
    },
    {
      initials: "BM",
      name: t("team.member3.name"),
      role: t("team.member3.role"),
      bio: t("team.member3.bio"),
    },
  ];

  return (
    <section
      className="py-32 relative"
      id="team"
      ref={ref}
      style={{ background: "var(--gray-900c)" }}
    >
      {/* Bg gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(circle at 80% 20%, rgba(128, 0, 255, 0.05) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-24 animate-on-scroll">
          <div className="text-sm font-semibold uppercase tracking-[2px] mb-4" style={{ color: "var(--primary)" }}>
            {t("team.subtitle")}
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
            {t("team.title")}
          </h2>
          <p className="text-lg max-w-[600px] mx-auto leading-relaxed" style={{ color: "var(--text-gray)" }}>
            {t("team.description")}
          </p>
        </div>

        {/* Members */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-[2]">
          {members.map((member, i) => {
            const Card = (
              <div
                className="team-member-card team-conic animate-on-scroll relative rounded-[25px] py-12 px-8 text-center overflow-hidden transition-all duration-400 cursor-pointer hover:-translate-y-2.5 hover:shadow-[0_30px_60px_rgba(0,0,0,0.3)]"
                style={{
                  background: "var(--glass)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                {/* Avatar */}
                <div
                  className="w-[120px] h-[120px] rounded-full mx-auto mb-8 flex items-center justify-center text-2xl font-bold relative"
                  style={{
                    background: "linear-gradient(135deg, var(--primary), var(--secondary))",
                    color: "var(--dark)",
                  }}
                >
                  {member.initials}
                  <div
                    className="absolute inset-[-3px] rounded-full -z-[1]"
                    style={{
                      background: "linear-gradient(135deg, var(--primary), var(--secondary))",
                      filter: "blur(15px)",
                      opacity: 0.5,
                    }}
                  />
                </div>

                <div className="text-xl font-bold mb-2 text-white">{member.name}</div>
                <div
                  className="font-semibold mb-4 uppercase tracking-wider text-sm"
                  style={{ color: "var(--primary)" }}
                >
                  {member.role}
                </div>
                <p className="leading-relaxed" style={{ color: "var(--text-gray)" }}>
                  {member.bio}
                </p>
              </div>
            );

            if (member.link) {
              return (
                <a key={i} href={member.link} target="_blank" rel="noopener noreferrer" className="block">
                  {Card}
                </a>
              );
            }
            return <div key={i}>{Card}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
