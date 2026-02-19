import React from "react";
import scss from "./Footer.module.scss";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import instagram from "../../assets/instagram (1).svg";
import WhatsApp from "../../assets/whatsapp-circle.svg";
import marker from "../../assets/marker (3).svg";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <div id={scss.footer}>
      <div className="container">
        <div className={scss.footer_text}>
          <div className={scss.footer_text1}>
            <h1>LavSkin</h1>
            <p>
              <span>LavSkin</span> - {t("footer.description")}
            </p>
          </div>

          <div className={scss.footer_text1}>
            <h3>{t("footer.quickLinks")}</h3>
            <NavLink to="/">
              <h4>{t("header.home")}</h4>
            </NavLink>
            <NavLink to="/about">
              <h4>{t("header.about")}</h4>
            </NavLink>
            <NavLink to="/shop">
              <h4>{t("header.shop")}</h4>
            </NavLink>
            <NavLink to="/contact">
              <h4>{t("header.contact")}</h4>
            </NavLink>
          </div>

          <div className={scss.footer_catalog}>
            <h3>{t("footer.shopByCategories")}</h3>
            <NavLink to="/skincare">
              <h4>{t("footer.skincare")}</h4>
            </NavLink>
            <NavLink to="/makeup">
              <h4>{t("footer.makeup")}</h4>
            </NavLink>
            <NavLink to="/haircare">
              <h4>{t("footer.haircare")}</h4>
            </NavLink>
          </div>

          <div className={scss.footer_contact}>
            <div className={scss.footer_contact1}>
              <img src={instagram} alt="Instagram" />
              <h3>lav_skin</h3>
            </div>
            <div className={scss.footer_contact1}>
              <img src={WhatsApp} alt="WhatsApp" />
              <h3>+996-708-432-345</h3>
            </div>
            <div className={scss.footer_contact1}>
              <img src={marker} alt={t("contact.addressTitle")} />
              <h3>{t("footer.address")}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
