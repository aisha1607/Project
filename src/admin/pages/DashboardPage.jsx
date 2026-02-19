import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { dashboardMetricsByRange } from "../data/mockData";
import { getHomeSlides, saveHomeSlides } from "../../config/homeSliderConfig";

const normalizeLanguage = (language) => {
  const normalized = String(language || "ru").toLowerCase();

  if (normalized.startsWith("en")) {
    return "en";
  }

  if (normalized.startsWith("ky")) {
    return "ky";
  }

  return "ru";
};

const CURRENCY_BY_LANGUAGE = {
  ru: { locale: "ru-RU", currency: "RUB" },
  en: { locale: "en-US", currency: "USD" },
  ky: { locale: "ky-KG", currency: "KGS" },
};

const DashboardPage = () => {
  const { t, i18n } = useTranslation();
  const [range, setRange] = useState("week");
  const [isSliderEditorOpen, setSliderEditorOpen] = useState(false);
  const [sliderDraft, setSliderDraft] = useState(() => getHomeSlides());

  const metrics = useMemo(
    () => dashboardMetricsByRange[range] || dashboardMetricsByRange.week,
    [range],
  );

  const maxValue = useMemo(
    () => Math.max(...metrics.chart.map((point) => point.value), 1),
    [metrics.chart],
  );

  const currentLanguage = normalizeLanguage(i18n.resolvedLanguage || i18n.language);
  const currencyConfig = CURRENCY_BY_LANGUAGE[currentLanguage] || CURRENCY_BY_LANGUAGE.ru;

  const currencyFormatter = useMemo(
    () =>
      new Intl.NumberFormat(currencyConfig.locale, {
        style: "currency",
        currency: currencyConfig.currency,
        maximumFractionDigits: 0,
      }),
    [currencyConfig.currency, currencyConfig.locale],
  );

  const compactFormatter = useMemo(
    () =>
      new Intl.NumberFormat(currencyConfig.locale, {
        notation: "compact",
        compactDisplay: "short",
        maximumFractionDigits: 1,
      }),
    [currencyConfig.locale],
  );

  const handleSliderChange = (index, value) => {
    setSliderDraft((current) =>
      current.map((item, itemIndex) => (itemIndex === index ? value : item)),
    );
  };

  const handleSliderReset = () => {
    setSliderDraft(getHomeSlides());
    setSliderEditorOpen(false);
  };

  const handleSliderSave = () => {
    const savedSlides = saveHomeSlides(sliderDraft);
    setSliderDraft(savedSlides);
    setSliderEditorOpen(false);
  };

  return (
    <section className="admin-page">
      <div className="admin-card-grid">
        <article className="admin-card">
          <h3>{t("adminDashboard.revenue")}</h3>
          <div className="metric">{currencyFormatter.format(metrics.revenue)}</div>
          <p className="hint">{t("adminDashboard.revenueHint")}</p>
        </article>

        <article className="admin-card">
          <h3>{t("adminDashboard.orders")}</h3>
          <div className="metric">{metrics.orders}</div>
          <p className="hint">{t("adminDashboard.ordersHint")}</p>
        </article>

        <article className="admin-card">
          <h3>{t("adminDashboard.avgCheck")}</h3>
          <div className="metric">{currencyFormatter.format(metrics.avgCheck)}</div>
          <p className="hint">{t("adminDashboard.avgCheckHint")}</p>
        </article>
      </div>

      <article className="admin-panel">
        <header className="admin-panel-head">
          <div>
            <h2 className="admin-panel-title">{t("adminDashboard.dynamicsTitle")}</h2>
            <p className="admin-panel-subtitle">{t("adminDashboard.dynamicsSubtitle")}</p>
          </div>

          <div className="admin-segmented">
            <button
              type="button"
              className={range === "week" ? "is-active" : ""}
              onClick={() => setRange("week")}
            >
              {t("adminDashboard.week")}
            </button>
            <button
              type="button"
              className={range === "month" ? "is-active" : ""}
              onClick={() => setRange("month")}
            >
              {t("adminDashboard.month")}
            </button>
          </div>
        </header>

        <div className="admin-panel-body">
          <div
            className="admin-bar-chart"
            style={{
              gridTemplateColumns: `repeat(${metrics.chart.length}, minmax(0, 1fr))`,
            }}
          >
            {metrics.chart.map((point) => {
              const normalizedHeight = Math.round((point.value / maxValue) * 100);

              return (
                <div className="admin-bar-item" key={point.label}>
                  <div className="admin-bar-track">
                    <div className="admin-bar-fill" style={{ height: `${normalizedHeight}%` }} />
                  </div>
                  <span className="admin-bar-label">
                    {t(`adminDashboard.chartLabel.${point.label}`, {
                      defaultValue: point.label,
                    })}
                  </span>
                  <span className="admin-bar-value">{compactFormatter.format(point.value)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </article>

      <article className="admin-panel">
        <header className="admin-panel-head">
          <div>
            <h2 className="admin-panel-title">{t("adminDashboard.homeSliderTitle")}</h2>
            <p className="admin-panel-subtitle">{t("adminDashboard.homeSliderSubtitle")}</p>
          </div>
          <button
            type="button"
            className="admin-button"
            onClick={() => setSliderEditorOpen((current) => !current)}
          >
            {isSliderEditorOpen
              ? t("adminDashboard.homeSliderClose")
              : t("adminDashboard.homeSliderOpen")}
          </button>
        </header>

        {isSliderEditorOpen ? (
          <div className="admin-panel-body">
            <div className="admin-modal-grid" style={{ marginTop: 0 }}>
              {sliderDraft.map((imageUrl, index) => (
                <input
                  key={`home-slide-${index + 1}`}
                  className="admin-input full"
                  placeholder={t("adminDashboard.homeSliderPlaceholder", {
                    index: index + 1,
                  })}
                  value={imageUrl}
                  onChange={(event) => handleSliderChange(index, event.target.value)}
                />
              ))}
            </div>

            <div className="admin-modal-actions" style={{ marginTop: 14 }}>
              <button
                type="button"
                className="admin-button-ghost"
                onClick={handleSliderReset}
              >
                {t("adminDashboard.homeSliderCancel")}
              </button>
              <button
                type="button"
                className="admin-button"
                onClick={handleSliderSave}
              >
                {t("adminDashboard.homeSliderSave")}
              </button>
            </div>
          </div>
        ) : null}
      </article>
    </section>
  );
};

export default DashboardPage;
