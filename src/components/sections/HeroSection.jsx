import "../../assets/style/HeroSection.css";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const HeroSection = () => {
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
    <section id="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1 className="hero-title" data-aos="fade-up">{t("hero_title")}</h1>

        <p className="hero-subtitle" data-aos="fade-up">{t("hero_subtitle")}</p>

        {/* NavLink orqali /products ga reloadsiz o'tish */}
        <NavLink to="/products" className="hero-btn" data-aos="fade-up">
          {t("hero_button")} 
        </NavLink>
      </div>
    </section>
  );
};

export default HeroSection;
