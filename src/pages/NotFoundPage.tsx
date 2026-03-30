import { Link } from "react-router-dom";
import { useI18n } from "../hooks/useI18n";

function NotFoundPage() {
  const { t } = useI18n();

  return (
    <section className="status-box page-box">
      <p>{t("pageNotFound")}</p>
      <Link to="/" className="ghost-button nav-link-button">
        {t("goHome")}
      </Link>
    </section>
  );
}

export default NotFoundPage;
