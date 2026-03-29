import "../assets/style/Marketplaces.css";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom"; // Yo'naltirish uchun

import ozonLogo from "../assets/images/marketplaces-icon/ozon.png";
import wbLogo from "../assets/images/marketplaces-icon/wb.png";
import uzumLogo from "../assets/images/marketplaces-icon/uzummarket.png";
import yandexLogo from "../assets/images/marketplaces-icon/yandexmarket.png";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Marketplaces = () => {
  const { t } = useTranslation();
  const navigate = useNavigate(); // Hookni chaqiramiz

  const marketplaces = [
    {
      id: "ozon", // ID qo'shdik
      name: t("mp_ozon_name"),
      region: t("mp_ozon_region"),
      desc: t("mp_ozon_desc"),
      link: "https://uz.ozon.com/...",
      logo: ozonLogo,
    },
    {
      id: "wb",
      name: t("mp_wb_name"),
      region: t("mp_wb_region"),
      desc: t("mp_wb_desc"),
      link: "https://www.wildberries.ru/...",
      logo: wbLogo,
    },
    {
      id: "uzum",
      name: t("mp_uzum_name"),
      region: t("mp_uzum_region"),
      desc: t("mp_uzum_desc"),
      link: "https://uzum.uz/...",
      logo: uzumLogo,
    },
    {
      id: "yandex",
      name: t("mp_yandex_name"),
      region: t("mp_yandex_region"),
      desc: t("mp_yandex_desc"),
      link: "https://market.yandex.uz/...",
      logo: yandexLogo,
    },
  ];

  useEffect(() => {
    AOS.init({ duration: 600, easing: "ease-out-cubic", once: true, offset: 80 });
  }, []);

  return (
    <section id="marketplaces-page">
      <div className="mp-wrapper">
        <h1 className="mp-heading" data-aos="fade-up">{t("mp_heading")}</h1>
        <p className="mp-subtitle" data-aos="fade-up" data-aos-delay="650">{t("mp_subtitle")}</p>

        <div className="mp-grid">
          {marketplaces.map((mkt) => (
            <div className="mp-card" key={mkt.id} data-aos="fade-up" data-aos-delay="800">
              <div className="mp-card-top">
                <div className="mp-logo-wrap">
                  <img src={mkt.logo} alt={mkt.name} className="mp-logo" />
                </div>
                <div className="mp-top-text">
                  <span className="mp-name">{mkt.name}</span>
                  <span className="mp-region">{mkt.region}</span>
                </div>
              </div>
              <p className="mp-desc">{mkt.desc}</p>
              
              {/* ENDI BU YERDA LINK EMAS, NAVIGATE ISHLATAMIZ */}
              <button 
                onClick={() => navigate(`/marketplaces/${mkt.id}`)} 
                className="mp-link-btn"
              >
                {t("mp_btn_visit")}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marketplaces;