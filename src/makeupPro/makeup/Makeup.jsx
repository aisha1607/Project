import React from "react";
import scss from "./Makeup.module.scss";
import { useTranslation } from "react-i18next";

const Makeup = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div className="container">
        <div className={scss.makeup_img}>
          <h2>{t("home.makeup")}</h2>
          <div className={scss.makeup_img1}>
            <div className={scss.btn1}>
              <img
                src="https://img01.ztat.net/article/spp-media-p1/c2c606c99c2f44acbc789992ade12154/a0876432687847278cd290b87a6d94d3.jpg?imwidth=1800&filter=packshot"
                alt={t("productCategories.lipstick")}
              />
              <button>
                <h3>{t("productCategories.lipstick")}</h3>
              </button>
            </div>

            <div className={scss.btn1}>
              <img
                src="https://conaturalintl.com/cdn/shop/files/04-01_512fa04f-13b0-48d4-a6ee-bee882478606.jpg?v=1757506552"
                alt={t("productCategories.blush")}
              />
              <button>
                <h3>{t("productCategories.blush")}</h3>
              </button>
            </div>

            <div className={scss.btn1}>
              <img
                src="https://www.allurecosmetics.in/cdn/shop/products/1_2cf7f73c-66d2-498b-9af5-37ef57270bed.jpg?v=1659436581"
                alt={t("productCategories.makeupBrush")}
              />
              <button>
                <h3>{t("productCategories.makeupBrush")}</h3>
              </button>
            </div>

            <div className={scss.btn1}>
              <img
                src="https://pimg.us.marykaycdn.com/HeroZoom/10000/2813%20Ultimate%20Mascara_1.jpg"
                alt={t("productCategories.mascara")}
              />
              <button>
                <h3>{t("productCategories.mascara")}</h3>
              </button>
            </div>

            <div className={scss.btn1}>
              <img
                src="https://pcdn.goldapple.ru/p/p/19000447810/web/696d674d61696e5f39336239623261326530623334346366383663356164646534356339376530308dddf7fd736515d.jpg"
                alt={t("productCategories.foundation")}
              />
              <button>
                <h3>{t("productCategories.foundation")}</h3>
              </button>
            </div>

            <div className={scss.btn1}>
              <img
                src="https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dwd5f52c93/Y0262001/Y0262001_C026200034_E01_RHC.jpg?sw=800"
                alt={t("productCategories.concealer")}
              />
              <button>
                <h3>{t("productCategories.concealer")}</h3>
              </button>
            </div>

            <div className={scss.btn1}>
              <img
                src="https://www.elfcosmetics.co.uk/dw/image/v2/BBXC_PRD/on/demandware.static/-/Sites-elf-master/default/dw931cdfb6/New%20Folder/82805_FCSPR_OpenA_C.jpg?sw=700&q=90&strip=false"
                alt={t("productCategories.settingSpray")}
              />
              <button>
                <h3>{t("productCategories.settingSpray")}</h3>
              </button>
            </div>

            <div className={scss.btn1}>
              <img
                src="https://www.anastasiabeverlyhills.com/cdn/shop/files/ABH_Liquid-Liner_Burgundy_02_Open.jpg?v=1724362965&width=500"
                alt={t("productCategories.eyeliner")}
              />
              <button>
                <h3>{t("productCategories.eyeliner")}</h3>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Makeup;
