import React from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useProduct } from "../../context/productContext";
import { useTheme } from "../../context/themeContext";

const formatPrice = (value) => `$${Number(value || 0).toFixed(2)}`;

const Favorites = () => {
  const { t } = useTranslation();
  const { isDark } = useTheme();
  const {
    addToCart,
    getItemQuantity,
    isFavorite,
    toggleFavorite,
    products,
    productsLoading,
    productsError,
    refreshProducts,
  } = useProduct();
  const pageBackground = isDark
    ? {
        background:
          "linear-gradient(90deg, #E8459A 0%, #5B2E4F 50%, #D98AAE 100%)",
      }
    : {
        background:
          "radial-gradient(circle at top left, #ff4da6, transparent 60%), radial-gradient(circle at bottom right, #ff99cc, transparent 60%)",
      };

  const safeProducts = Array.isArray(products) ? products : [];
  const favoriteProducts = safeProducts.filter((product) => isFavorite(product.id));

  if (productsLoading) {
    return (
      <section className="py-10" style={pageBackground}>
        <div className="container px-4 sm:px-5 lg:px-0">
          <div
            className={`rounded-2xl border px-5 py-12 text-center ${
              isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <h2 className="text-2xl font-bold">{t("favorites.loadingTitle")}</h2>
            <p className={`mt-2 ${isDark ? "text-white/75" : "text-slate-600"}`}>
              {t("favorites.loadingDescription")}
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (productsError) {
    return (
      <section className="py-10" style={pageBackground}>
        <div className="container px-4 sm:px-5 lg:px-0">
          <div
            className={`rounded-2xl border px-5 py-12 text-center ${
              isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <h2 className="text-2xl font-bold">{t("favorites.cannotLoadTitle")}</h2>
            <p className={`mt-2 ${isDark ? "text-white/75" : "text-slate-600"}`}>
              {t("favorites.cannotLoadDescription")}
            </p>
            <button
              type="button"
              onClick={refreshProducts}
              className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-rose-400 px-4 text-sm font-semibold text-black transition-colors hover:bg-rose-300"
            >
              {t("favorites.retry")}
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (favoriteProducts.length === 0) {
    return (
      <section className="py-10" style={pageBackground}>
        <div className="container px-4 sm:px-5 lg:px-0">
          <div
            className={`mx-auto max-w-2xl rounded-3xl border px-6 py-14 text-center sm:px-8 ${
              isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <h1 className="text-2xl font-black sm:text-3xl">{t("favorites.emptyTitle")}</h1>
            <p className={`mt-3 text-sm sm:text-base ${isDark ? "text-white/75" : "text-slate-600"}`}>
              {t("favorites.emptyDescription")}
            </p>
            <NavLink
              to="/shop"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-rose-400 px-5 text-sm font-semibold text-black transition-colors hover:bg-rose-300"
            >
              {t("favorites.goToCatalog")}
            </NavLink>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 sm:py-10" style={pageBackground}>
      <div className="container px-4 sm:px-5 lg:px-0">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-black sm:text-3xl">{t("favorites.title")}</h1>
            <p className={`${isDark ? "text-white/75" : "text-slate-600"}`}>
              {t("favorites.itemCount", { count: favoriteProducts.length })}
            </p>
          </div>

          <NavLink
            to="/korzina"
            className="inline-flex h-10 items-center justify-center rounded-xl bg-rose-400 px-4 text-sm font-semibold text-black transition-colors hover:bg-rose-300"
          >
            {t("favorites.goToCart")}
          </NavLink>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {favoriteProducts.map((product) => {
            const itemQuantity = getItemQuantity(product.id);

            return (
              <article
                key={product.id}
                className={`group overflow-hidden rounded-2xl border transition-transform duration-200 hover:-translate-y-1 ${
                  isDark
                    ? "border-white/10 bg-white/5 text-white hover:border-rose-300/50"
                    : "border-slate-200 bg-white text-slate-900 hover:border-rose-400"
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  <button
                    type="button"
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={t("shop.favoriteRemove")}
                    title={t("shop.favoriteRemove")}
                    className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center text-red-500 transition-transform duration-150 hover:scale-110"
                    style={{ filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.65))" }}
                  >
                    <FavoriteIcon sx={{ fontSize: 20 }} />
                  </button>

                  {!product.inStock ? (
                    <span className="absolute left-3 top-3 rounded-full bg-red-600/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                      {t("shop.outOfStock")}
                    </span>
                  ) : null}
                </div>

                <div className="p-4">
                  {itemQuantity > 0 ? (
                    <p className={`mb-1 text-xs font-medium ${isDark ? "text-rose-200" : "text-rose-700"}`}>
                      {t("shop.inCart", { count: itemQuantity })}
                    </p>
                  ) : null}

                  <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${isDark ? "text-rose-200/80" : "text-rose-700"}`}>
                    {product.category}
                  </p>

                  <h3 className="mt-2 min-h-[56px] text-lg font-bold leading-7">{product.name}</h3>

                  <div className="mt-4 flex items-end gap-2">
                    <p className="text-xl font-black">{formatPrice(product.price)}</p>
                    {product.oldPrice && Number(product.oldPrice) > Number(product.price) ? (
                      <p className={`text-sm line-through ${isDark ? "text-white/55" : "text-slate-400"}`}>
                        {formatPrice(product.oldPrice)}
                      </p>
                    ) : null}
                  </div>

                  <NavLink
                    to={`/shop/${product.id}`}
                    className={`mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl border px-4 text-sm font-semibold transition-colors ${
                      isDark
                        ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
                        : "border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    {t("shop.viewDetails")}
                  </NavLink>

                  <button
                    type="button"
                    disabled={!product.inStock}
                    onClick={() => addToCart(product, 1)}
                    className={`mt-3 inline-flex h-10 w-full items-center justify-center rounded-xl px-4 text-sm font-semibold transition-colors ${
                      product.inStock
                        ? "bg-rose-400 text-black hover:bg-rose-300"
                        : isDark
                          ? "cursor-not-allowed bg-white/10 text-white/50"
                          : "cursor-not-allowed bg-slate-200 text-slate-400"
                    }`}
                  >
                    {product.inStock
                      ? itemQuantity > 0
                        ? t("shop.addOneMore")
                        : t("shop.addToCart")
                      : t("shop.unavailable")}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Favorites;

