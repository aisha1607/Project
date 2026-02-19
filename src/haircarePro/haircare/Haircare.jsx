import React from "react";
import scss from "./Haircare.module.scss";
import { useTranslation } from "react-i18next";

const Haircare = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div className="container">
        <div className={scss.haircare_text}>
          <h2>{t("home.haircare")}</h2>
          <div className={scss.haircare_img}>
            <div className={scss.haircare_img1}>
              <img
                src="https://image.atomy.com/MY/goods/M00694/org/061/241011000027061.jpg?w=1360&h=1360"
                alt={t("productCategories.shampoo")}
              />
              <button>
                <h3>{t("productCategories.shampoo")}</h3>
              </button>
            </div>

            <div className={scss.haircare_img1}>
              <img
                src="https://moonstarsworld.in/cdn/shop/files/174.jpg?v=1721389676&width=1445"
                alt={t("productCategories.hairMask")}
              />
              <button>
                <h3>{t("productCategories.hairMask")}</h3>
              </button>
            </div>

            <div className={scss.haircare_img1}>
              <img
                src="https://iffahmuslimah.com/wp-content/uploads/2020/04/Hair-Tonic-Large.jpeg"
                alt={t("productCategories.hairTonic")}
              />
              <button>
                <h3>{t("productCategories.hairTonic")}</h3>
              </button>
            </div>

            <div className={scss.haircare_img1}>
              <img
                src="https://trego.pk/cdn/shop/files/hair-growth-serum_1200x.jpg?v=1762893496"
                alt={t("productCategories.hairGrowthSerum")}
              />
              <button>
                <h3>{t("productCategories.hairGrowthSerum")}</h3>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Haircare;
