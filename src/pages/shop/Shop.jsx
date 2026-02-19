import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useTheme } from "../../context/themeContext";
import { useProduct } from "../../context/productContext";

const ALL_CATEGORY = "__all__";

const sortProducts = (list, sortBy) => {
  const copy = [...list];

  switch (sortBy) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating);
    case "name":
      return copy.sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
    default:
      return copy.sort((a, b) => b.reviews - a.reviews);
  }
};

const Shop = () => {
  const { t } = useTranslation();
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const {
    addToCart,
    cartCount,
    getItemQuantity,
    isFavorite,
    toggleFavorite,
    products,
    productsLoading,
    productsError,
    refreshProducts,
  } = useProduct();
  const safeProducts = Array.isArray(products) ? products : [];
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORY);
  const [sortBy, setSortBy] = useState("popular");
  const [maxPrice, setMaxPrice] = useState(0);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const pageBackground = isDark
    ? {
        background:
          "linear-gradient(90deg, #E8459A 0%, #5B2E4F 50%, #D98AAE 100%)",
      }
    : {
        background:
          "radial-gradient(circle at top left, #ff4da6, transparent 60%), radial-gradient(circle at bottom right, #ff99cc, transparent 60%)",
      };

  const categories = useMemo(
    () => [ALL_CATEGORY, ...new Set(safeProducts.map((item) => item.category).filter(Boolean))],
    [safeProducts],
  );

  const maxAvailablePrice = useMemo(() => {
    const highest = safeProducts.reduce(
      (max, product) => Math.max(max, Number(product.price) || 0),
      0,
    );
    return Math.max(50, Math.ceil(highest / 5) * 5);
  }, [safeProducts]);

  const priceLabel = safeProducts.length === 0 ? 0 : maxPrice || maxAvailablePrice;

  useEffect(() => {
    if (safeProducts.length === 0) {
      setMaxPrice(0);
      return;
    }

    setMaxPrice((current) =>
      current > 0 ? Math.min(current, maxAvailablePrice) : maxAvailablePrice,
    );
  }, [maxAvailablePrice, safeProducts.length]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = safeProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === ALL_CATEGORY || product.category === selectedCategory;
      const matchesSearch =
        normalizedQuery.length === 0 ||
        String(product.name || "").toLowerCase().includes(normalizedQuery);
      const matchesStock = !onlyInStock || product.inStock;
      const matchesPrice = Number(product.price || 0) <= priceLabel;

      return matchesCategory && matchesSearch && matchesStock && matchesPrice;
    });

    return sortProducts(filtered, sortBy);
  }, [searchQuery, selectedCategory, sortBy, priceLabel, onlyInStock, safeProducts]);

  const categoryCounters = useMemo(() => {
    return categories.reduce((acc, category) => {
      if (category === ALL_CATEGORY) {
        acc[category] = safeProducts.length;
      } else {
        acc[category] = safeProducts.filter((item) => item.category === category).length;
      }
      return acc;
    }, {});
  }, [categories, safeProducts]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory(ALL_CATEGORY);
    setSortBy("popular");
    setMaxPrice(maxAvailablePrice);
    setOnlyInStock(false);
  };

  const handleFavoriteClick = (productId, favorite) => {
    toggleFavorite(productId);

    if (!favorite) {
      navigate("/favorites");
    }
  };

  return (
    <section className="py-8 sm:py-10" style={pageBackground}>
      <div className="container px-4 sm:px-5 lg:px-0">
        <div
          className={`rounded-3xl border p-6 sm:p-8 ${
            isDark
              ? "border-white/10 bg-gradient-to-r from-[#E8459A] via-[#5B2E4F] to-[#D98AAE] text-white"
              : "border-slate-200 bg-gradient-to-r from-white via-slate-50 to-rose-50 text-slate-900"
          }`}
        >
          <p
            className={`text-xs font-semibold uppercase tracking-[0.2em] ${
              isDark ? "text-rose-200/80" : "text-rose-700"
            }`}
          >
            {t("shop.heroLabel")}
          </p>
          <h1 className="mt-3 text-2xl font-black sm:text-3xl lg:text-4xl">
            {t("shop.heroTitle")}
          </h1>
          <p className={`mt-3 max-w-2xl text-sm sm:text-base ${isDark ? "text-white/75" : "text-slate-600"}`}>
            {t("shop.heroDescription")}
          </p>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[280px,1fr]">
          <aside
            className={`h-fit rounded-2xl border p-4 sm:p-5 lg:sticky lg:top-24 ${
              isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <h2 className="text-base font-bold">{t("shop.filters")}</h2>

            <div className="mt-4">
              <label
                htmlFor="catalog-search"
                className={`mb-2 block text-sm font-medium ${isDark ? "text-white/80" : "text-slate-700"}`}
              >
                {t("shop.searchLabel")}
              </label>
              <input
                id="catalog-search"
                type="text"
                placeholder={t("shop.searchPlaceholder")}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className={`w-full rounded-xl border px-3 py-2 text-sm outline-none transition-colors ${
                  isDark
                    ? "border-white/15 bg-white/10 text-white placeholder:text-white/40 focus:border-rose-300/70"
                    : "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-rose-500"
                }`}
              />
            </div>

            <div className="mt-5">
              <p className={`text-sm font-medium ${isDark ? "text-white/80" : "text-slate-700"}`}>
                {t("shop.category")}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {categories.map((category) => {
                  const isActive = selectedCategory === category;
                  const categoryLabel =
                    category === ALL_CATEGORY ? t("shop.allCategories") : category;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? isDark
                            ? "border-rose-300/70 bg-rose-300/20 text-rose-100"
                            : "border-rose-600 bg-rose-100 text-rose-800"
                          : isDark
                            ? "border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
                            : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {categoryLabel}
                      <span className={`${isDark ? "text-white/60" : "text-slate-400"}`}>
                        ({categoryCounters[category]})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-sm">
                <span className={isDark ? "text-white/80" : "text-slate-700"}>{t("shop.maxPrice")}</span>
                <strong>${priceLabel}</strong>
              </div>
              <input
                type="range"
                min="0"
                max={maxAvailablePrice}
                step="1"
                value={priceLabel}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                disabled={safeProducts.length === 0}
                className="mt-3 w-full cursor-pointer accent-rose-400"
              />
            </div>

            <label className="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(event) => setOnlyInStock(event.target.checked)}
                className="h-4 w-4 accent-rose-400"
              />
              <span className={isDark ? "text-white/85" : "text-slate-700"}>{t("shop.onlyInStock")}</span>
            </label>

            <button
              type="button"
              onClick={resetFilters}
              className={`mt-5 inline-flex w-full items-center justify-center rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
                isDark
                  ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
                  : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
              }`}
            >
              {t("shop.resetFilters")}
            </button>
          </aside>

          <div className="min-w-0">
            <div
              className={`mb-4 flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
              }`}
            >
              <p className={`text-sm ${isDark ? "text-white/80" : "text-slate-600"}`}>
                {productsLoading
                  ? t("shop.loadingProducts")
                  : productsError
                    ? t("shop.cannotLoadProducts")
                    : t("shop.foundProducts", { count: filteredProducts.length })}
              </p>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <select
                  aria-label={t("shop.sortAria")}
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className={`h-10 rounded-xl border px-3 text-sm outline-none transition-colors ${
                    isDark
                      ? "border-white/15 bg-white/10 text-white focus:border-rose-300/70"
                      : "border-slate-300 bg-white text-slate-900 focus:border-rose-500"
                  }`}
                >
                  <option value="popular">{t("shop.sortPopular")}</option>
                  <option value="price-asc">{t("shop.sortPriceAsc")}</option>
                  <option value="price-desc">{t("shop.sortPriceDesc")}</option>
                  <option value="rating">{t("shop.sortRating")}</option>
                  <option value="name">{t("shop.sortName")}</option>
                </select>

                <NavLink
                  to="/korzina"
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-rose-400 px-4 text-sm font-semibold text-black transition-colors hover:bg-rose-300"
                >
                  {t("shop.goToCart", { count: cartCount })}
                </NavLink>
              </div>
            </div>

            {productsLoading ? (
              <div
                className={`rounded-2xl border px-5 py-12 text-center ${
                  isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
                }`}
              >
                <h3 className="text-xl font-bold">{t("shop.loadingTitle")}</h3>
                <p className={`mt-2 text-sm ${isDark ? "text-white/75" : "text-slate-600"}`}>
                  {t("shop.loadingDescription")}
                </p>
              </div>
            ) : productsError ? (
              <div
                className={`rounded-2xl border px-5 py-12 text-center ${
                  isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
                }`}
              >
                <h3 className="text-xl font-bold">{t("shop.cannotLoadTitle")}</h3>
                <p className={`mt-2 text-sm ${isDark ? "text-white/75" : "text-slate-600"}`}>
                  {t("shop.cannotLoadDescription")}
                </p>
                <button
                  type="button"
                  onClick={refreshProducts}
                  className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-rose-400 px-4 text-sm font-semibold text-black transition-colors hover:bg-rose-300"
                >
                  {t("shop.retry")}
                </button>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div
                className={`rounded-2xl border px-5 py-12 text-center ${
                  isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
                }`}
              >
                <h3 className="text-xl font-bold">{t("shop.nothingFound")}</h3>
                <p className={`mt-2 text-sm ${isDark ? "text-white/75" : "text-slate-600"}`}>
                  {t("shop.tryChangeFilters")}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-rose-400 px-4 text-sm font-semibold text-black transition-colors hover:bg-rose-300"
                >
                  {t("shop.resetAndShowAll")}
                </button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => {
                  const itemQuantity = getItemQuantity(product.id);
                  const favorite = isFavorite(product.id);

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

                        {product.badge ? (
                          <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                            {product.badge}
                          </span>
                        ) : null}

                        <button
                          type="button"
                          onClick={() => handleFavoriteClick(product.id, favorite)}
                          aria-label={favorite ? t("shop.favoriteRemove") : t("shop.favoriteAdd")}
                          title={favorite ? t("shop.favoriteRemove") : t("shop.favoriteAdd")}
                          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center transition-transform duration-150 hover:scale-110 ${
                            favorite ? "text-red-500" : "text-white"
                          }`}
                          style={{ filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.65))" }}
                        >
                          {favorite ? <FavoriteIcon sx={{ fontSize: 20 }} /> : <FavoriteBorderIcon sx={{ fontSize: 20 }} />}
                        </button>

                        {!product.inStock ? (
                          <span className="absolute right-3 top-[52px] rounded-full bg-red-600/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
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

                        {favorite ? (
                          <p className={`mb-1 text-xs font-medium ${isDark ? "text-rose-200" : "text-rose-700"}`}>
                            {t("shop.favoriteAdded")}
                          </p>
                        ) : null}

                        <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${isDark ? "text-rose-200/80" : "text-rose-700"}`}>
                          {product.category}
                        </p>

                        <h3 className="mt-2 min-h-[56px] text-lg font-bold leading-7">{product.name}</h3>

                        <p className={`mt-1 text-xs ${isDark ? "text-white/70" : "text-slate-500"}`}>
                          {t("shop.rating", {
                            rating: Number(product.rating || 0).toFixed(1),
                            reviews: Number(product.reviews || 0),
                          })}
                        </p>

                        <div className="mt-4 flex items-end gap-2">
                          <p className="text-xl font-black">${product.price}</p>
                          {product.oldPrice && product.oldPrice > product.price ? (
                            <p className={`text-sm line-through ${isDark ? "text-white/55" : "text-slate-400"}`}>
                              ${product.oldPrice}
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shop;



