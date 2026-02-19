import React from "react";
import scss from "./About.module.scss";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";

const About = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div className={scss.about_img}>
        {/* <img
          src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=2400&q=90"
          alt="Beauty Background"
        /> */}
        <img
          src="https://i.pinimg.com/736x/74/71/8d/74718df233d4f77a073ec06afff337bc.jpg"
          alt=""
        />
        <h1>{t("about.heroTitle")}</h1>
        <NavLink to="/shop">
          <button>{t("about.catalog")}</button>
        </NavLink>
        <div className={scss.ou}>
          <div className={scss.our}>
            <h3>{t("about.storyTitle")}</h3>
            <p>{t("about.storyText")}</p>
          </div>
          <div className={scss.our1}>
            <h3>{t("about.specialistsTitle")}</h3>
            <p>{t("about.specialistsText")}</p>

            <div className={scss.im}>
              <div className={scss.im1}>
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1600&q=90"
                  alt="Aijan"
                />
                <h2>Aijan</h2>
                <h3>{t("about.skincareConsultant")}</h3>
              </div>

              <div className={scss.im1}>
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1600&q=90"
                  alt="Alina"
                />
                <h2>Alina</h2>
                <h3>{t("about.haircareConsultant")}</h3>
              </div>

              <div className={scss.im1}>
                <img
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=90"
                  alt="Diana"
                />
                <h2>Diana</h2>
                <h3>{t("about.makeupConsultant")}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
