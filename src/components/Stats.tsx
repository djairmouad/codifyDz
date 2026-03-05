import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          let current = 0;
          const increment = target / 100;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.ceil(current));
            }
          }, 30);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span
      ref={ref}
      className="text-6xl font-black mb-4 block"
      style={{
        background: "linear-gradient(135deg, var(--primary), var(--secondary))",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {count}{suffix}
    </span>
  );
}

export default function Stats() {
  const { t } = useTranslation();

  const stats = [
    { target: 150, label: t("stats.projects") },
    { target: 50, label: t("stats.clients") },
    { target: 99, label: t("stats.success") },
    { target: 24, label: t("stats.support") },
  ];

  return (
    <section
      className="py-24 relative stats-pattern"
      style={{ background: "linear-gradient(135deg, var(--dark), var(--gray-800c))" }}
    >
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="text-center p-8">
              <AnimatedCounter target={stat.target} />
              <div className="font-medium uppercase tracking-wider" style={{ color: "var(--text-gray)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
