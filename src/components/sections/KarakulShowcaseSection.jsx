import "../../assets/style/KarakulShowcaseSection.css";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const KarakulShowcaseSection = () => {
  const { t } = useTranslation();

  useEffect(() => {
    AOS.init({
      duration: 600, // tez, premium
      easing: "ease-out-cubic",
      once: true, // minimalizm = 1 marta
      offset: 80, // kechikmasdan
    });
  }, []);

  return (
    <section id="karakul-showcase">
      <div className="ks-wrapper">
        <div className="ks-left" data-aos="fade-left">
          <p className="ks-tagline">{t("ks_tagline")}</p>

          <h2 className="ks-title">
            {t("ks_title_main")} <span>{t("ks_title_span")}</span>
          </h2>

          <p className="ks-text">{t("ks_text")}</p>

          <div className="ks-pills" data-aos="fade-up" data-aos-delay="500">
            <span>{t("ks_pill_coats")}</span>
            <span>{t("ks_pill_hats")}</span>
            <span>{t("ks_pill_accessories")}</span>
          </div>

          <div className="ks-links" data-aos="fade-up" data-aos-delay="1000">
            <NavLink to="/products" className="ks-link-main">
              {t("ks_link_collection")}
            </NavLink>

            <NavLink to="/about" className="ks-link-secondary">
              {t("ks_link_story")}
            </NavLink>
          </div>
        </div>

        <div className="ks-right" data-aos="fade-left" data-aos-delay="600">
          <div className="ks-main-card"></div>
          <div className="ks-mini-card ks-mini-top"></div>
          <div className="ks-mini-card ks-mini-bottom"></div>
          <div className="ks-vertical-label">{t("ks_vertical_label")}</div>
        </div>
      </div>
    </section>
  );
};

export default KarakulShowcaseSection;
