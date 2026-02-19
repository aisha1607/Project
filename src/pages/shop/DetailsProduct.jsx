import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useTheme } from "../../context/themeContext";
import { useProduct } from "../../context/productContext";

const formatPrice = (value) => `$${Number(value || 0).toFixed(2)}`;

const DetailsProduct = () => {
  const { t } = useTranslation();
  const { productId } = useParams();
  const { isDark } = useTheme();
  const navigate = useNavigate();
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

  const safeProducts = Array.isArray(products) ? products : [];
  const product = safeProducts.find((item) => String(item.id) === String(productId));
  const itemQuantity = product ? getItemQuantity(product.id) : 0;
  const favorite = product ? isFavorite(product.id) : false;
  const galleryImages = useMemo(() => {
    if (!product) {
      return [];
    }

    return Array.from(
      new Set(
        [product.image, product.imageSecondary, product.imageThird]
          .map((imageUrl) => String(imageUrl || "").trim())
          .filter(Boolean),
      ),
    );
  }, [product]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [galleryImages]);

  const activeImage = galleryImages[activeImageIndex] || product?.image || "";

  const handleNextImage = () => {
    if (galleryImages.length <= 1) {
      return;
    }

    setActiveImageIndex((current) => (current + 1) % galleryImages.length);
  };

  const handlePrevImage = () => {
    if (galleryImages.length <= 1) {
      return;
    }

    setActiveImageIndex((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1,
    );
  };

  const handleFavoriteClick = () => {
    if (!product) {
      return;
    }

    toggleFavorite(product.id);

    if (!favorite) {
      navigate("/favorites");
    }
  };

  if (productsLoading) {
    return (
      <section className="py-10">
        <div className="container px-4 sm:px-5 lg:px-0">
          <div
            className={`rounded-2xl border px-5 py-12 text-center ${
              isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <h2 className="text-2xl font-bold">{t("details.loadingTitle")}</h2>
            <p className={`mt-2 ${isDark ? "text-white/75" : "text-slate-600"}`}>
              {t("details.loadingDescription")}
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (productsError) {
    return (
      <section className="py-10">
        <div className="container px-4 sm:px-5 lg:px-0">
          <div
            className={`rounded-2xl border px-5 py-12 text-center ${
              isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <h2 className="text-2xl font-bold">{t("details.cannotLoadTitle")}</h2>
            <p className={`mt-2 ${isDark ? "text-white/75" : "text-slate-600"}`}>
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
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="py-10">
        <div className="container px-4 sm:px-5 lg:px-0">
          <div
            className={`rounded-2xl border px-5 py-12 text-center ${
              isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <h2 className="text-2xl font-bold">{t("details.productNotFoundTitle")}</h2>
            <p className={`mt-2 ${isDark ? "text-white/75" : "text-slate-600"}`}>
              {t("details.productNotFoundDescription")}
            </p>
            <NavLink
              to="/shop"
              className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-rose-400 px-4 text-sm font-semibold text-black transition-colors hover:bg-rose-300"
            >
              {t("details.backToCatalog")}
            </NavLink>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 sm:py-10">
      <div className="container px-4 sm:px-5 lg:px-0">
        <div className="mb-4">
          <NavLink
            to="/shop"
            className={`text-sm font-semibold ${
              isDark ? "text-rose-200 hover:text-rose-100" : "text-rose-700 hover:text-rose-600"
            }`}
          >
            {`<- ${t("details.backToCatalog")}`}
          </NavLink>
        </div>

        <article
          className={`overflow-hidden rounded-3xl border ${
            isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
          }`}
        >
          <div className="grid gap-0 lg:grid-cols-[1.1fr,1fr]">
            <div className="p-4 sm:p-5">
              <div className="grid gap-3 sm:grid-cols-[78px,1fr]">
                <div className="flex gap-2 sm:flex-col">
                  {galleryImages.map((imageUrl, index) => {
                    const isActiveImage = activeImageIndex === index;

                    return (
                      <button
                        key={`${imageUrl}-${index}`}
                        type="button"
                        onClick={() => setActiveImageIndex(index)}
                        className={`aspect-square w-16 overflow-hidden rounded-xl border transition-colors sm:w-full ${
                          isActiveImage
                            ? isDark
                              ? "border-rose-300 bg-rose-300/10"
                              : "border-rose-500 bg-rose-50"
                            : isDark
                              ? "border-white/15 hover:border-white/30"
                              : "border-slate-300 hover:border-slate-400"
                        }`}
                      >
                        <img
                          src={imageUrl}
                          alt={`${product.name} ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <img
                    src={activeImage}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />

                  {galleryImages.length > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevImage}
                        aria-label={t("details.prevImage")}
                        className={`absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border text-lg font-bold transition-colors ${
                          isDark
                            ? "border-white/25 bg-black/50 text-white hover:bg-black/70"
                            : "border-slate-300 bg-white/90 text-slate-800 hover:bg-white"
                        }`}
                      >
                        {"<"}
                      </button>
                      <button
                        type="button"
                        onClick={handleNextImage}
                        aria-label={t("details.nextImage")}
                        className={`absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border text-lg font-bold transition-colors ${
                          isDark
                            ? "border-white/25 bg-black/50 text-white hover:bg-black/70"
                            : "border-slate-300 bg-white/90 text-slate-800 hover:bg-white"
                        }`}
                      >
                        {">"}
                      </button>
                    </>
                  ) : null}

                  {product.badge ? (
                    <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                      {product.badge}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p
                className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                  isDark ? "text-rose-200/80" : "text-rose-700"
                }`}
              >
                {product.category}
              </p>
              <div className="mt-3 flex items-start justify-between gap-3">
                <h1 className="text-2xl font-black sm:text-3xl">{product.name}</h1>
                <button
                  type="button"
                  onClick={handleFavoriteClick}
                  aria-label={favorite ? t("shop.favoriteRemove") : t("shop.favoriteAdd")}
                  title={favorite ? t("shop.favoriteRemove") : t("shop.favoriteAdd")}
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center transition-transform duration-150 hover:scale-110 ${
                    favorite ? "text-red-500" : "text-white"
                  }`}
                  style={{ filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.65))" }}
                >
                  {favorite ? <FavoriteIcon sx={{ fontSize: 22 }} /> : <FavoriteBorderIcon sx={{ fontSize: 22 }} />}
                </button>
              </div>

              {favorite ? (
                <p className={`mt-2 text-sm font-semibold ${isDark ? "text-rose-200" : "text-rose-700"}`}>
                  {t("shop.favoriteAdded")}
                </p>
              ) : null}

              <p className={`mt-3 text-sm ${isDark ? "text-white/75" : "text-slate-600"}`}>
                {`SKU: ${product.sku}`}
              </p>
              <p className={`mt-1 text-sm ${isDark ? "text-white/75" : "text-slate-600"}`}>
                {t("details.rating", {
                  rating: Number(product.rating || 0).toFixed(1),
                  reviews: Number(product.reviews || 0),
                })}
              </p>
              <p className={`mt-1 text-sm ${isDark ? "text-white/75" : "text-slate-600"}`}>
                {t("details.updated", { date: product.updatedAt || t("inventory.noDate") })}
              </p>

              <div className="mt-5 flex items-end gap-3">
                <p className="text-3xl font-black">{formatPrice(product.price)}</p>
                {product.oldPrice && Number(product.oldPrice) > Number(product.price) ? (
                  <p className={`text-base line-through ${isDark ? "text-white/55" : "text-slate-400"}`}>
                    {formatPrice(product.oldPrice)}
                  </p>
                ) : null}
              </div>

              <p className={`mt-4 text-sm ${isDark ? "text-white/75" : "text-slate-600"}`}>
                {product.inStock
                  ? t("details.inStock", { count: Number(product.stock || 0) })
                  : t("details.outOfStock")}
              </p>

              {itemQuantity > 0 ? (
                <p className={`mt-3 text-sm font-semibold ${isDark ? "text-rose-200" : "text-rose-700"}`}>
                  {t("details.inCart", { count: itemQuantity })}
                </p>
              ) : null}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => addToCart(product, 1)}
                  className={`inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-semibold transition-colors ${
                    product.inStock
                      ? "bg-rose-400 text-black hover:bg-rose-300"
                      : isDark
                        ? "cursor-not-allowed bg-white/10 text-white/50"
                        : "cursor-not-allowed bg-slate-200 text-slate-400"
                  }`}
                >
                  {product.inStock ? t("details.addToCart") : t("details.unavailable")}
                </button>

                <NavLink
                  to="/korzina"
                  className={`inline-flex h-11 items-center justify-center rounded-xl border px-5 text-sm font-semibold transition-colors ${
                    isDark
                      ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
                      : "border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {t("details.goToCart")}
                </NavLink>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default DetailsProduct;


