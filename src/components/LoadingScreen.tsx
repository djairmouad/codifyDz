import { useTranslation } from "react-i18next";

interface Props {
  loading: boolean;
}

export default function LoadingScreen({ loading }: Props) {
  const { t } = useTranslation();

  return (
    <div className={`loading-screen ${loading ? "" : "hidden"}`}>
      <div className="loader"></div>
      <div
        className="mt-8 text-lg font-semibold"
        style={{ color: "var(--primary)", animation: "pulse 2s ease-in-out infinite" }}
      >
        {t("loading")}
      </div>
    </div>
  );
}
