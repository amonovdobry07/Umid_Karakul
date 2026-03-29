import "../assets/style/About.css";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom"; // ✅ SPA navigatsiya uchun qo'shildi
import video from "../assets/matketDetail/IMG_6954.MOV";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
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
    <section id="about-page">
      <div className="about-wrapper">
        <div className="about-hero">
          <div className="about-hero-text" data-aos="fade-right">
            <p className="about-kicker">{t("about_kicker")}</p>
            <h1>{t("about_title")}</h1>

            <p className="about-lead">{t("about_lead")}</p>
            <p className="about-body">{t("about_body")}</p>

            <div className="about-badges" data-aos="fade-up">
              <span>{t("about_badge_handmade")}</span>
              <span>{t("about_badge_limited")}</span>
              <span>{t("about_badge_location")}</span>
            </div>
          </div>

          <div className="about-hero-image" data-aos="fade-left">
            <video src={video} autoPlay muted loop playsInline>
              {/* Brauzer video formatini qo'llamasa ko'rinadigan matn */}
              Sizning brauzeringiz video formatini qo'llab-quvvatlamaydi.
            </video>
          </div>
        </div>

        <div className="about-stats" data-aos="fade-up" data-aos-delay="500">
          <div className="stat-card">
            <p className="stat-number">8+</p>
            <p className="stat-label">{t("about_stat_years")}</p>
            <p className="stat-text">{t("about_stat_years_text")}</p>
          </div>

          <div className="stat-card" data-aos="fade-up" data-aos-delay="600">
            <p className="stat-number">100%</p>
            <p className="stat-label">{t("about_stat_handmade")}</p>
            <p className="stat-text">{t("about_stat_handmade_text")}</p>
          </div>

          <div className="stat-card" data-aos="fade-up" data-aos-delay="700">
            <p className="stat-number">Limited</p>
            <p className="stat-label">{t("about_stat_collections")}</p>
            <p className="stat-text">{t("about_stat_collection_text")}</p>
          </div>
        </div>

        <div className="about-story-block">
          <div className="about-story">
            <h2 data-aos="fade-right" data-aos-delay="500">
              {t("about_story_title")}
            </h2>
            <p data-aos="fade-right" data-aos-delay="600">
              {t("about_story_p1")}
            </p>
            <p data-aos="fade-right" data-aos-delay="700">
              {t("about_story_p2")}
            </p>
          </div>

          <div className="about-difference">
            <h3 data-aos="fade-left" data-aos-delay="500">
              {t("about_diff_title")}
            </h3>
            <ul>
              <li data-aos="fade-left" data-aos-delay="500">
                {t("about_diff_1")}
              </li>
              <li data-aos="fade-left" data-aos-delay="600">
                {t("about_diff_2")}
              </li>
              <li data-aos="fade-left" data-aos-delay="700">
                {t("about_diff_3")}
              </li>
              <li data-aos="fade-left" data-aos-delay="800">
                {t("about_diff_4")}
              </li>
            </ul>
          </div>
        </div>

        <div className="about-process">
          <h2 data-aos="fade-right" data-aos-delay="500">
            {t("about_process_title")}
          </h2>

          <div className="process-steps" data-aos="fade-right">
            <div
              className="process-item"
              data-aos="fade-right"
              data-aos-delay="500"
            >
              <span className="step-number">01</span>
              <h4>{t("about_process_step1")}</h4>
              <p>{t("about_process_step1_text")}</p>
            </div>

            <div
              className="process-item"
              data-aos="fade-right"
              data-aos-delay="600"
            >
              <span className="step-number">02</span>
              <h4>{t("about_process_step2")}</h4>
              <p>{t("about_process_step2_text")}</p>
            </div>

            <div
              className="process-item"
              data-aos="fade-right"
              data-aos-delay="700"
            >
              <span className="step-number">03</span>
              <h4>{t("about_process_step3")}</h4>
              <p>{t("about_process_step3_text")}</p>
            </div>

            <div
              className="process-item"
              data-aos="fade-right"
              data-aos-delay="800"
            >
              <span className="step-number">04</span>
              <h4>{t("about_process_step4")}</h4>
              <p>{t("about_process_step4_text")}</p>
            </div>
          </div>
        </div>

        <div className="about-cta">
          <div className="about-cta-inner">
            <p className="cta-kicker" data-aos="fade-up" data-aos-delay="500">
              {t("about_cta_kicker")}
            </p>
            <h2 data-aos="fade-up" data-aos-delay="600">
              {t("about_cta_title")}
            </h2>
            <p data-aos="fade-up" data-aos-delay="700">
              {t("about_cta_text")}
            </p>

            <div
              className="cta-actions"
              data-aos="fade-up"
              data-aos-delay="900"
            >
              {/* 
                OLDINGI VARIANT:
                <a href="/contacts" ...> => sahifani to'liq yangilardi.
                HOZIR:
                NavLink bilan SPA ichida ichki navigatsiya, reloadsiz.
              */}
              <NavLink to="/contacts" className="cta-btn primary">
                {t("about_cta_btn_contact")}
              </NavLink>

              <NavLink to="/products" className="cta-btn ghost">
                {t("about_cta_btn_collection")}
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
