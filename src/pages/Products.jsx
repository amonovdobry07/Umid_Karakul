import { useState, useEffect } from "react";
import "../assets/style/Products.css";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";

// Rasmlar importi
import tavar1 from "../assets/maxsulotlar/maxsulot_1__450sum.jpg"
import tavar2 from "../assets/maxsulotlar/maxsulot_2__1m500sum.jpg"
import tavar3 from "../assets/maxsulotlar/maxsulot_3__250sum.jpg"
import tavar4 from "../assets/maxsulotlar/maxsulot_4__1m500sum.jpg"
import tavar5 from "../assets/maxsulotlar/maxsulot_5__500sum.jpg"
import tavar6 from "../assets/maxsulotlar/maxsulot_6__850sum.jpg"
import tavar7 from "../assets/maxsulotlar/maxsulot_7__750sum.jpg"
import tavar8 from "../assets/maxsulotlar/maxsulot_8__400sum.jpg"
import tavar9 from "../assets/maxsulotlar/maxsulot_9__600sum.jpg"
import tavar10 from "../assets/maxsulotlar/maxsulot_10__500sum.jpg"
import tavar11 from "../assets/maxsulotlar/maxsulot_11__950sum.jpg"
import tavar12 from "../assets/maxsulotlar/maxsulot_12__1m500sum.jpg"
import tavar13 from "../assets/maxsulotlar/maxsulot_13__250sum.jpg"
import tavar14 from "../assets/maxsulotlar/maxsulot_14__250sum.jpg"
import tavar15 from "../assets/maxsulotlar/maxsulot_15__300sum.jpg"


// Mahsulotlar massivi (Narxlardan "so'm" olib tashlandi, faqat raqam qoldi)
const allProducts = [
  { id: 1, name: "pr_name_1", desc: "pr_desc_1", price: "450 000", category: "bosh-kiyim", tag: "Limited", image: tavar1 },
  { id: 2, name: "pr_name_2", desc: "pr_desc_2", price: "1 500 000", category: "palto", tag: "New", image: tavar2 },
  { id: 3, name: "pr_name_3", desc: "pr_desc_3", price: "250 000", category: "bosh-kiyim", tag: "Bestseller", image: tavar3 },
  { id: 4, name: "pr_name_4", desc: "pr_desc_4", price: "1 500 000", category: "palto", tag: "", image: tavar4 },
  { id: 5, name: "pr_name_5", desc: "pr_desc_5", price: "500 000", category: "bosh-kiyim", tag: "Limited", image: tavar5 },
  { id: 6, name: "pr_name_6", desc: "pr_desc_6", price: "850 000", category: "bosh-kiyim", tag: "", image: tavar6 },
  { id: 7, name: "pr_name_7", desc: "pr_desc_3", price: "750 000", category: "bosh-kiyim", tag: "", image: tavar7 },
  { id: 8, name: "pr_name_8", desc: "pr_desc_3", price: "400 000", category: "bosh-kiyim", tag: "Limited", image: tavar8 },
  { id: 9, name: "pr_name_9", desc: "pr_desc_3", price: "600 000", category: "bosh-kiyim", tag: "New", image: tavar9 },
  { id: 10, name: "pr_name_10", desc: "pr_desc_3", price: "500 000", category: "bosh-kiyim", tag: "New", image: tavar10 },
  { id: 11, name: "pr_name_11", desc: "pr_desc_3", price: "950 000", category: "bosh-kiyim", tag: "New", image: tavar11 },
  { id: 12, name: "pr_name_12", desc: "pr_desc_3", price: "1 500 000", category: "bosh-kiyim", tag: "New", image: tavar12 },
  { id: 13, name: "pr_name_13", desc: "pr_desc_3", price: "250 000", category: "bosh-kiyim", tag: "New", image: tavar13 },
  { id: 14, name: "pr_name_14", desc: "pr_desc_3", price: "250 000", category: "bosh-kiyim", tag: "New", image: tavar14 },
  { id: 15, name: "pr_name_15", desc: "pr_desc_3", price: "300 000", category: "bosh-kiyim", tag: "New", image: tavar15 },
];

// Filtrlash tugmalari uchun tarjima kalitlari
const categoryFilters = [
  { key: "all", label: "cat_all" },
  { key: "palto", label: "cat_palto" },
  { key: "bosh-kiyim", label: "cat_bosh_kiyim" },
  { key: "aksessuar", label: "cat_aksessuar" },
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const { t } = useTranslation();

  // Filtrlash logikasi
  const filteredProducts = activeCategory === "all"
    ? allProducts
    : allProducts.filter((p) => p.category === activeCategory);

  // Animatsiyalarni ishga tushirish
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <section id="products-page">
      <div className="pr-wrapper">
        {/* Sarlavha qismi */}
        <div className="pr-header">
          <p className="pr-kicker" data-aos="fade-right">{t("pr_kicker")}</p>
          <h1 data-aos="fade-up">{t("pr_heading")}</h1>
          <p className="pr-lead" data-aos="fade-left">{t("pr_lead")}</p>
        </div>

        {/* Filtrlar qismi */}
        <div className="pr-filters">
          {categoryFilters.map((cat) => (
            <button
              data-aos="fade-up"
              key={cat.key}
              className={activeCategory === cat.key ? "pr-filter-btn active" : "pr-filter-btn"}
              onClick={() => setActiveCategory(cat.key)}
            >
              {t(cat.label)}
            </button>
          ))}
        </div>

        {/* Mahsulotlar gridi */}
        <div className="pr-grid">
          {filteredProducts.length === 0 && (
            <p className="pr-empty">{t("pr_empty")}</p>
          )}

          {filteredProducts.map((product) => (
            <article className="pr-card" key={product.id} data-aos="fade-up" data-aos-delay="200">
              <div className="pr-image-wrap">
                <img src={product.image} alt={t(product.name)} />
                {product.tag && (
                  <span className="pr-tag">
                    {/* Taglarni tarjima qilish */}
                    {product.tag === "Limited" ? t("pr_tag_limited") :
                     product.tag === "New" ? t("pr_tag_new") :
                     product.tag === "Bestseller" ? t("pr_tag_bestseller") : product.tag}
                  </span>
                )}
              </div>

              <div className="pr-card-body" style={{ position: 'relative' }}>
                <div className="pr-meta">
                  <h3 style={{ marginTop: "5px" }}>{t(product.name)}</h3>
                  {/* NARX: Raqam + Tarjima qilingan valyuta */}
                  <span style={{ position: "absolute", right: '20px' }} className="pr-price">
                    {product.price} {t("currency")}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;