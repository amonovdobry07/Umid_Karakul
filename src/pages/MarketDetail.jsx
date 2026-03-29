import React, { useMemo } from 'react'; // useMemo qo'shildi
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import "../assets/style/MarketDetail.css";

// Logotiplar va rasmlar importi (o'zgarmadi)
import ozon from "../assets/images/marketplaces-icon/ozon.png";
import uzum from "../assets/images/marketplaces-icon/uzummarket.png";
import wb from "../assets/images/marketplaces-icon/wb.png";
import yandexmarket from "../assets/images/marketplaces-icon/yandexmarket.png";
import ozon_1 from "../assets/images/marketLink/ozon_1.png";
import ozon_2 from "../assets/images/marketLink/ozon_2.png";
import ozon_3 from "../assets/images/marketLink/ozon_3.png";
import uzum_1 from "../assets/images/marketLink/uzum_1.png";
import uzum_2 from "../assets/images/marketLink/uzum_2.png";
import wb_1 from "../assets/images/marketLink/wb_1.png";
import wb_2 from "../assets/images/marketLink/wb_2.png";
import wb_3 from "../assets/images/marketLink/wb_3.png";
import yandex_1 from "../assets/images/marketLink/yandex_4.png";
import yandex_2 from "../assets/images/marketLink/yandex_2.png";
import yandex_3 from "../assets/images/marketLink/yandex_3.png";

const MarketDetail = () => {
  const { marketId } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();

  // marketData-ni useMemo ichiga olamiz, shunda u faqat til o'zgarganda yangilanadi
  const marketData = useMemo(() => ({
    ozon: { 
      title: t("mp_ozon_title"), 
      mainColor: "#005bff", 
      logo: ozon, 
      desc: t("mp_ozon_desc"),
      products: [
        { id: 1, img: ozon_1, url: "https://uz.ozon.com/product/kepka-muzhskie-golovnye-ubory-iz-karakulya-i-kombinirovannyh-naturalnyh-materialov-3639042025/" },
        { id: 2, img: ozon_2, url: "https://uz.ozon.com/product/kepka-muzhskie-golovnye-ubory-iz-karakulya-i-kombinirovannyh-naturalnyh-materialov-3639746327/" },
        { id: 3, img: ozon_3, url: "https://uz.ozon.com/product/kepka-muzhskie-golovnye-ubory-iz-karakulya-i-kombinirovannyh-naturalnyh-materialov-3639762135/" },
      ]
    },
    wb: { 
      title: t("mp_wb_title"), 
      mainColor: "#481173", 
      logo: wb, 
      desc: t("mp_wb_desc"),
      products: [
        { id: 1, img: wb_1, url: "https://www.wildberries.ru/catalog/883215942/detail.aspx?targetUrl=GP" },
        { id: 2, img: wb_2, url: "https://www.wildberries.ru/catalog/881654135/detail.aspx?targetUrl=GP" },
        { id: 3, img: wb_3, url: "https://www.wildberries.ru/catalog/882120894/detail.aspx?targetUrl=GP" },
      ]
    },
    uzum: { 
      title: t("mp_uzum_title"), 
      mainColor: "#7000ff", 
      logo: uzum, 
      desc: t("mp_uzum_desc"),
      products: [
        { id: 1, img: uzum_1, url: "https://uzum.uz/uz/product/qoraqul-bosh-kiyimi-2520671" },
        { id: 2, img: uzum_2, url: "https://uzum.uz/uz/product/erkaklar-uchun-tabiiy-2521668" },
      ]
    },
    yandex: { 
      title: t("mp_yandex_title"), 
      mainColor: "#ffdb4d", 
      logo: yandexmarket, 
      desc: t("mp_yandex_desc"),
      products: [
        { id: 1, img: yandex_1, url: "https://market.yandex.uz/card/muzhskaya-zimnyaya-shapka-iz-karakulya-i-mekha-norki--eto-elegantnyy-i-praktichnyy-golovnoy-ubor/5259667367?businessId=216503443&ogV=-12" },
        { id: 2, img: yandex_2, url: "https://market.yandex.uz/card/muzhskaya-zimnyaya-shapka-iz-karakulya-i-mekha-norki--eto-elegantnyy-i-praktichnyy-golovnoy-ubor/5259377784?businessId=216503443&ogV=-12" },
        { id: 3, img: yandex_3, url: "https://market.yandex.uz/card/muzhskaya-zimnyaya-shapka-iz-karakulya-i-mekha-norki--eto-elegantnyy-i-praktichnyy-golovnoy-ubor/5258901967?businessId=216503443&ogV=-12" },
      ]
    }
  }), [t]);

  const currentMarket = marketData[marketId];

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
        
        <header className="md-top-nav">
          <button onClick={() => navigate(-1)} className="md-minimal-back">
            ← {t("back")}
          </button>
          <div className="md-brand-info">
            <img src={currentMarket.logo} alt={`${currentMarket.title} logo`} className="md-small-logo" />
            <h1 className="md-brand-title">{currentMarket.title}</h1>
          </div>
        </header>

        <section className="md-desc-section">
          <div className="md-line" style={{ backgroundColor: currentMarket.mainColor }}></div>
          <p className="md-text-desc">{currentMarket.desc}</p>
        </section>

        <section className="md-elements-gallery">
          <div className="md-gallery-grid">
            {currentMarket.products.map((item, index) => (
              <a 
                href={item.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                key={item.id}
                className={`md-gallery-item item-${index + 1}`}
                style={{ borderBottom: `4px solid ${currentMarket.mainColor}` }}
              >
                <img src={item.img} alt={`${currentMarket.title} item ${index + 1}`} />
              </a>
            ))}
          </div>
        </section>

        <footer className="md-bottom-actions">
           
        </footer>
      </div>
    </div>
  );
};

export default MarketDetail;