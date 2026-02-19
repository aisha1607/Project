import React, { useMemo, useState } from "react";
import scss from "./Skincare.module.scss";
import { useTranslation } from "react-i18next";

const ALL_SKIN_TYPES = "all";

const SKIN_TYPE_FALLBACKS = {
  normal: "Нормальная",
  dry: "Сухая",
  oily: "Жирная",
  combination: "Комбинированная",
  sensitive: "Чувствительная",
};

const SKINCARE_ITEMS = [
  {
    id: "skn-1",
    name: "Vitamin C Bright Serum",
    typeLabel: "Сыворотка",
    price: 2390,
    skinTypes: ["normal", "combination", "oily"],
    concern: "Тусклый тон и пост-акне",
    texture: "Легкая водная сыворотка",
    usage: "Утро / вечер",
  },
  {
    id: "skn-2",
    name: "Barrier Repair Cream",
    typeLabel: "Крем",
    price: 1990,
    skinTypes: ["dry", "sensitive", "normal"],
    concern: "Сухость и покраснение",
    texture: "Плотный питательный крем",
    usage: "Вечер",
  },
  {
    id: "skn-3",
    name: "AHA Gentle Toner",
    typeLabel: "Тонер",
    price: 1590,
    skinTypes: ["oily", "combination", "normal"],
    concern: "Неровный рельеф и черные точки",
    texture: "Легкий кислотный тоник",
    usage: "Вечер 2-3 раза в неделю",
  },
  {
    id: "skn-4",
    name: "Daily Soft SPF 50",
    typeLabel: "SPF-крем",
    price: 1890,
    skinTypes: ["normal", "dry", "sensitive", "combination"],
    concern: "Защита от UV и фотостарения",
    texture: "Крем-гель без белого следа",
    usage: "Каждое утро",
  },
  {
    id: "skn-5",
    name: "Hydro Cleansing Oil",
    typeLabel: "Гидрофильное масло",
    price: 1490,
    skinTypes: ["dry", "normal", "combination"],
    concern: "Макияж и SPF-очищение",
    texture: "Масло с эмульсией",
    usage: "Вечер, первый этап очищения",
  },
  {
    id: "skn-6",
    name: "Niacinamide Balance Gel",
    typeLabel: "Гель-крем",
    price: 1690,
    skinTypes: ["oily", "combination", "sensitive"],
    concern: "Жирный блеск и расширенные поры",
    texture: "Легкий охлаждающий гель",
    usage: "Утро / вечер",
  },
  {
    id: "skn-7",
    name: "Soothing Sheet Mask",
    typeLabel: "Тканевая маска",
    price: 790,
    skinTypes: ["sensitive", "dry", "normal"],
    concern: "Раздражение и обезвоженность",
    texture: "Ткань с эссенцией",
    usage: "1-2 раза в неделю",
  },
  {
    id: "skn-8",
    name: "Foam Amino Cleanser",
    typeLabel: "Очищающее средство",
    price: 1290,
    skinTypes: ["normal", "combination", "sensitive"],
    concern: "Мягкое ежедневное очищение",
    texture: "Кремовая пена",
    usage: "Утро / вечер",
  },
];

const MAX_PRICE = SKINCARE_ITEMS.reduce(
  (currentMax, item) => Math.max(currentMax, item.price),
  0,
);

const Skincare = () => {
  const { t } = useTranslation();
  const [selectedSkinType, setSelectedSkinType] = useState(ALL_SKIN_TYPES);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);

  const skinTypeOptions = useMemo(
    () => [
      ALL_SKIN_TYPES,
      ...Object.keys(SKIN_TYPE_FALLBACKS),
    ],
    [],
  );

  const filteredItems = useMemo(() => {
    return SKINCARE_ITEMS.filter((item) => {
      const skinTypeMatch =
        selectedSkinType === ALL_SKIN_TYPES ||
        item.skinTypes.includes(selectedSkinType);
      const priceMatch = item.price <= maxPrice;

      return skinTypeMatch && priceMatch;
    });
  }, [selectedSkinType, maxPrice]);

  const resetFilters = () => {
    setSelectedSkinType(ALL_SKIN_TYPES);
    setMaxPrice(MAX_PRICE);
  };

  const getSkinTypeLabel = (skinTypeKey) =>
    t(`skincarePage.skinTypes.${skinTypeKey}`, {
      defaultValue: SKIN_TYPE_FALLBACKS[skinTypeKey] || skinTypeKey,
    });

  return (
    <section className={scss.skincareSection}>
      <div className="container">
        <div className={scss.heroBlock}>
          <h2>{t("home.skincare")}</h2>
          <p>
            {t("skincarePage.subtitle", {
              defaultValue:
                "Подберите уход по цене и типу кожи: сразу видно текстуру, назначение и формат использования.",
            })}
          </p>
        </div>

        <div className={scss.contentGrid}>
          <aside className={scss.filtersPanel}>
            <h3>
              {t("shop.filters", {
                defaultValue: "Фильтры",
              })}
            </h3>

            <div className={scss.filterBlock}>
              <p>{t("skincarePage.skinType", { defaultValue: "Тип кожи" })}</p>
              <div className={scss.skinTypeChips}>
                {skinTypeOptions.map((skinType) => {
                  const active = selectedSkinType === skinType;
                  const label =
                    skinType === ALL_SKIN_TYPES
                      ? t("shop.allCategories", { defaultValue: "Все" })
                      : getSkinTypeLabel(skinType);

                  return (
                    <button
                      key={skinType}
                      type="button"
                      className={active ? scss.activeChip : ""}
                      onClick={() => setSelectedSkinType(skinType)}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={scss.filterBlock}>
              <div className={scss.priceRow}>
                <span>{t("shop.maxPrice", { defaultValue: "Макс. цена" })}</span>
                <strong>{maxPrice} сом</strong>
              </div>
              <input
                type="range"
                min="700"
                max={MAX_PRICE}
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                className={scss.priceSlider}
              />
            </div>

            <button type="button" className={scss.resetButton} onClick={resetFilters}>
              {t("shop.resetFilters", { defaultValue: "Сбросить фильтры" })}
            </button>
          </aside>

          <div className={scss.cardsArea}>
            <p className={scss.resultCount}>
              {t("shop.foundProducts", {
                count: filteredItems.length,
                defaultValue: `Найдено товаров: ${filteredItems.length}`,
              })}
            </p>

            {filteredItems.length === 0 ? (
              <div className={scss.emptyState}>
                <h4>
                  {t("shop.nothingFound", {
                    defaultValue: "Ничего не найдено",
                  })}
                </h4>
                <p>
                  {t("shop.tryChangeFilters", {
                    defaultValue: "Измените фильтры, чтобы увидеть больше вариантов.",
                  })}
                </p>
              </div>
            ) : (
              <div className={scss.cardsGrid}>
                {filteredItems.map((item) => (
                  <article key={item.id} className={scss.infoCard}>
                    <p className={scss.typeBadge}>{item.typeLabel}</p>
                    <h4>{item.name}</h4>

                    <div className={scss.infoRows}>
                      <p>
                        <span>{t("skincarePage.price", { defaultValue: "Цена" })}:</span> {item.price} сом
                      </p>
                      <p>
                        <span>
                          {t("skincarePage.skinType", { defaultValue: "Тип кожи" })}:
                        </span>{" "}
                        {item.skinTypes.map(getSkinTypeLabel).join(", ")}
                      </p>
                      <p>
                        <span>
                          {t("skincarePage.concern", { defaultValue: "Задача" })}:
                        </span>{" "}
                        {item.concern}
                      </p>
                      <p>
                        <span>
                          {t("skincarePage.texture", { defaultValue: "Текстура" })}:
                        </span>{" "}
                        {item.texture}
                      </p>
                      <p>
                        <span>
                          {t("skincarePage.usage", { defaultValue: "Применение" })}:
                        </span>{" "}
                        {item.usage}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skincare;
