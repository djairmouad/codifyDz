import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useScrollAnimation } from "./useScrollAnimation";
import SendMail from "../service/SendMail";

export default function Contact() {
  const { t } = useTranslation();
  const ref = useScrollAnimation();
  const [btnState, setBtnState] = useState<"idle" | "launching" | "done" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBtnState("launching");

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const emailData = {
      user_name: formData.get("name") as string,
      user_email: formData.get("email") as string,
      project_type: formData.get("project") as string,
      message: formData.get("message") as string,
      email_date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    try {
      await SendMail(emailData);
      setBtnState("done");
      form.reset();
      setTimeout(() => setBtnState("idle"), 4000);
    } catch (error) {
      console.error("Email failed:", error);
      setBtnState("error");
      setTimeout(() => setBtnState("idle"), 4000);
    }
  };

  const btnText =
    btnState === "launching"
      ? t("contact.form.launching")
      : btnState === "done"
        ? t("contact.form.launched")
        : btnState === "error"
          ? "❌ Failed to send. Try again."
          : t("contact.form.submit");

  return (
    <section className="py-32 relative" id="contact" ref={ref} style={{ background: "var(--dark)" }}>
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-24 animate-on-scroll">
          <div className="text-sm font-semibold uppercase tracking-[2px] mb-4" style={{ color: "var(--primary)" }}>
            {t("contact.subtitle")}
          </div>
          <h2
            className="font-extrabold"
            style={{
              fontSize: "clamp(3rem, 6vw, 5rem)",
              background: "linear-gradient(135deg, var(--white), var(--primary))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {t("contact.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Info */}
          <div className="animate-on-scroll slide-left">
            <h3
              className="text-4xl font-bold mb-8"
              style={{
                background: "linear-gradient(135deg, var(--white), var(--primary))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {t("contact.infoTitle")}
            </h3>
            <p className="text-lg leading-relaxed mb-12" style={{ color: "var(--text-gray)" }}>
              {t("contact.infoDesc")}
            </p>

            <div className="flex flex-col gap-6">
              {[
                { icon: "📧", label: t("contact.email"), value: "djairmouad@gmail.com" },
                { icon: "📱", label: t("contact.phone"), value: "\u202A+213 658 025 414\u202C" },
                { icon: "📍", label: t("contact.location"), value: t("contact.locationValue") },
              ].map((method, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 rounded-2xl transition-all hover:border-cyan-400"
                  style={{
                    background: "var(--glass)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary))" }}
                  >
                    {method.icon}
                  </div>
                  <div>
                    <strong className="text-white">{method.label}</strong>
                    <p style={{ color: "var(--text-gray)" }}>{method.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="animate-on-scroll slide-right rounded-[25px] p-12"
            style={{
              background: "var(--glass)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            {/* Success / Error Banner */}
            {btnState === "done" && (
              <div
                className="mb-8 p-4 rounded-2xl text-center font-semibold text-lg"
                style={{
                  background: "rgba(0, 255, 64, 0.1)",
                  border: "1px solid rgba(0, 255, 64, 0.3)",
                  color: "#00ff40",
                }}
              >
                ✅ {t("contact.form.launched")}
              </div>
            )}
            {btnState === "error" && (
              <div
                className="mb-8 p-4 rounded-2xl text-center font-semibold text-lg"
                style={{
                  background: "rgba(255, 0, 0, 0.1)",
                  border: "1px solid rgba(255, 0, 0, 0.3)",
                  color: "#ff4040",
                }}
              >
                ❌ Failed to send. Please try again.
              </div>
            )}

            {[
              { id: "name", label: t("contact.form.name"), type: "text" },
              { id: "email", label: t("contact.form.email"), type: "email" },
              { id: "project", label: t("contact.form.project"), type: "text", placeholder: t("contact.form.projectPlaceholder") },
            ].map((field) => (
              <div key={field.id} className="mb-8">
                <label className="block font-semibold mb-2" style={{ color: "var(--primary)" }}>
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.id}
                  placeholder={field.placeholder}
                  required={field.id !== "project"}
                  className="w-full px-6 py-4 rounded-2xl text-white text-base transition-all focus:outline-none"
                  style={{
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "var(--primary)";
                    e.target.style.boxShadow = "0 0 20px rgba(0, 255, 255, 0.2)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
            ))}

            <div className="mb-8">
              <label className="block font-semibold mb-2" style={{ color: "var(--primary)" }}>
                {t("contact.form.message")}
              </label>
              <textarea
                name="message"
                placeholder={t("contact.form.messagePlaceholder")}
                required
                rows={4}
                className="w-full px-6 py-4 rounded-2xl text-white text-base transition-all focus:outline-none resize-y"
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--primary)";
                  e.target.style.boxShadow = "0 0 20px rgba(0, 255, 255, 0.2)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            <button
              type="submit"
              disabled={btnState !== "idle"}
              className="w-full py-5 rounded-2xl font-semibold text-lg transition-all hover:-translate-y-0.5 hover:shadow-[0_15px_30px_rgba(0,255,255,0.3)] disabled:opacity-70"
              style={{
                background:
                  btnState === "done"
                    ? "linear-gradient(135deg, #00ff40, #00cc33)"
                    : btnState === "error"
                      ? "linear-gradient(135deg, #ff4040, #cc0000)"
                      : "linear-gradient(135deg, var(--primary), var(--secondary))",
                color: btnState === "done" || btnState === "error" ? "#fff" : "var(--dark)",
                border: "none",
                cursor: btnState === "idle" ? "pointer" : "default",
              }}
            >
              {btnText}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}