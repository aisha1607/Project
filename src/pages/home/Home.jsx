import React from "react";
import scss from "./Home.module.scss";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import HeroSlider from "../heroSlider/HeroSlider";

const Home = () => {
  const { t } = useTranslation();
  const stats = [
    {
      value: t("home.statsClients"),
      label: t("home.statsClientsLabel"),
    },
    {
      value: t("home.statsOrders"),
      label: t("home.statsOrdersLabel"),
    },
    {
      value: t("home.statsBrands"),
      label: t("home.statsBrandsLabel"),
    },
    {
      value: t("home.statsSupport"),
      label: t("home.statsSupportLabel"),
    },
  ];
  const benefits = [
    {
      title: t("home.benefit1Title"),
      text: t("home.benefit1Text"),
    },
    {
      title: t("home.benefit2Title"),
      text: t("home.benefit2Text"),
    },
    {
      title: t("home.benefit3Title"),
      text: t("home.benefit3Text"),
    },
  ];

  return (
    <div className={scss.homePage}>
      <div className={scss.home_img}>
        <HeroSlider />
      </div>

      <section className={scss.home_text}>
        <div className={scss.sectionHead}>
          <h2>{t("home.shopByCategories")}</h2>
          <p>{t("home.categoriesSubtitle")}</p>
        </div>
        <div className={scss.home_img1}>
          <article className={scss.img2}>
            <img
              src="https://www.justmylook.com/cdn/shop/articles/Introducing-Korean-Skin-Care.png?v=1725350079"
              alt={t("home.skincare")}
            />
            <NavLink to="/skincare" className={scss.categoryLink}>
              <h3>{t("home.skincare")}</h3>
            </NavLink>
          </article>

          <article className={scss.img2}>
            <img
              src="https://glam.ph/cdn/shop/articles/shutterstock_1408306232.jpg?v=1730275754"
              alt={t("home.makeup")}
            />
            <NavLink to="/makeup" className={scss.categoryLink}>
              <h3>{t("home.makeup")}</h3>
            </NavLink>
          </article>

          <article className={scss.img2}>
            <img
              src="https://thebodycare.co.in/cdn/shop/files/02_49.jpg?v=1751626213"
              alt={t("home.haircare")}
            />
            <NavLink to="/haircare" className={scss.categoryLink}>
              <h3>{t("home.haircare")}</h3>
            </NavLink>
          </article>
        </div>
      </section>

      <section className={scss.info_block}>
        <div className={scss.info_intro}>
          <span>{t("home.infoBadge")}</span>
          <h3>{t("home.infoTitle")}</h3>
          <p>{t("home.infoText")}</p>
          <div className={scss.info_actions}>
            <NavLink to="/shop" className={scss.primaryBtn}>
              {t("home.infoCatalogBtn")}
            </NavLink>
            <NavLink to="/contact" className={scss.secondaryBtn}>
              {t("home.infoContactBtn")}
            </NavLink>
          </div>
        </div>
        <div className={scss.stats_grid}>
          {stats.map((item) => (
            <article className={scss.stat_card} key={`${item.value}-${item.label}`}>
              <h4>{item.value}</h4>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={scss.benefits}>
        <h3>{t("home.whyChooseTitle")}</h3>
        <div className={scss.benefits_grid}>
          {benefits.map((item, index) => (
            <article className={scss.benefit_card} key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
