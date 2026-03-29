import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import "../assets/style/MarketDetail.css";

// Logotiplar
import ozon from "../assets/images/marketplaces-icon/ozon.png";
import uzum from "../assets/images/marketplaces-icon/uzummarket.png";
import wb from "../assets/images/marketplaces-icon/wb.png";
import yandexmarket from "../assets/images/marketplaces-icon/yandexmarket.png";

// Mahsulotlar (Elementlar)
import elem1 from "../assets/matketDetail/elem1.jpeg";
import elem2 from "../assets/matketDetail/elem2.jpeg";
import elem3 from "../assets/matketDetail/elem3.jpeg";

const MarketDetail = () => {
  const { marketId } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Tarjimalarga asoslangan dinamik ma'lumotlar
  const marketData = {
    ozon: { 
      title: t("mp_ozon_title"), 
      mainColor: "#005bff", 
      logo: ozon, 
      desc: t("mp_ozon_desc") 
    },
    wb: { 
      title: t("mp_wb_title"), 
      mainColor: "#481173", 
      logo: wb, 
      desc: t("mp_wb_desc") 
    },
    uzum: { 
      title: t("mp_uzum_title"), 
      mainColor: "#7000ff", 
      logo: uzum, 
      desc: t("mp_uzum_desc") 
    },
    yandex: { 
      title: t("mp_yandex_title"), 
      mainColor: "#ffdb4d", 
      logo: yandexmarket, 
      desc: t("mp_yandex_desc") 
    }
  };

  const currentMarket = marketData[marketId];
  const elements = [elem1, elem2, elem3];

  if (!currentMarket) {
    return (
      <div className="md-error-page">
        <h2>{t("market_not_found")}</h2>
        <button onClick={() => navigate('/marketplaces')} className="md-minimal-back">
          {t("back")}
        </button>
      </div>
    );
  }

  return (
    <div className="md-page-wrapper">
      <div className="md-main-container">
        
        {/* HEADER: Logo kichik, orqaga qaytish bilan bir qatorda */}
        <header className="md-top-nav">
          <button onClick={() => navigate(-1)} className="md-minimal-back">
            ← {t("back")}
          </button>
          <div className="md-brand-info">
            <img src={currentMarket.logo} alt="logo" className="md-small-logo" />
            <h1 className="md-brand-title">{currentMarket.title}</h1>
          </div>
        </header>

        {/* INFO SECTION */}
        <section className="md-desc-section">
          <div className="md-line" style={{ backgroundColor: currentMarket.mainColor }}></div>
          <p className="md-text-desc">{currentMarket.desc}</p>
        </section>

        {/* GALLERY SECTION: Mahsulotlar katta va markazda */}
        <section className="md-elements-gallery">
          <div className="md-gallery-grid">
            {elements.map((img, index) => (
              <div 
                key={index} 
                className={`md-gallery-item item-${index + 1}`}
                style={{ borderBottom: `4px solid ${currentMarket.mainColor}` }}
              >
                <img src={img} alt={`element-${index}`} />
                <div className="md-img-overlay">
                  <span>{t("element_label")} 0{index + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER ACTIONS */}
        <footer className="md-bottom-actions">
           <button 
             className="md-visit-btn" 
             style={{ 
               backgroundColor: currentMarket.mainColor, 
               color: marketId === 'yandex' ? '#000' : '#fff' 
             }}
           >
             {t("visit_store")}
           </button>
        </footer>

      </div>
    </div>
  );
};

export default MarketDetail;