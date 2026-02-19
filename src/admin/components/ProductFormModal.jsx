import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const EMPTY_FORM_DATA = {
  name: "",
  sku: "",
  price: "",
  oldPrice: "",
  stock: "",
  category: "",
  status: "active",
  image: "",
  imageSecondary: "",
  imageThird: "",
  badge: "",
  rating: "4.5",
  reviews: "0",
};

const toInputValue = (value) =>
  value === null || typeof value === "undefined" ? "" : String(value);

const toNumberValue = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const mapProductToFormData = (product) => ({
  ...EMPTY_FORM_DATA,
  ...product,
  name: toInputValue(product?.name),
  sku: toInputValue(product?.sku),
  price: toInputValue(product?.price),
  oldPrice: toInputValue(product?.oldPrice),
  stock: toInputValue(product?.stock),
  category: toInputValue(product?.category),
  status: toInputValue(product?.status) || "active",
  image: toInputValue(product?.image),
  imageSecondary: toInputValue(product?.imageSecondary || product?.image2),
  imageThird: toInputValue(product?.imageThird || product?.image3),
  badge: toInputValue(product?.badge),
  rating: toInputValue(product?.rating ?? 4.5),
  reviews: toInputValue(product?.reviews ?? 0),
});

const ProductFormModal = ({
  mode = "create",
  product,
  categories,
  statuses,
  onSubmit,
  onClose,
}) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState(EMPTY_FORM_DATA);
  const [showSliderFields, setShowSliderFields] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (mode === "edit" && product) {
      setFormData(mapProductToFormData(product));
      setShowSliderFields(
        Boolean(
          product?.imageSecondary ||
            product?.image2 ||
            product?.imageThird ||
            product?.image3,
        ),
      );
      setError("");
      return;
    }

    setFormData(EMPTY_FORM_DATA);
    setShowSliderFields(false);
    setError("");
  }, [mode, product]);

  const handleChange = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const normalizedName = formData.name.trim();
    const normalizedPrice = toNumberValue(formData.price, NaN);

    if (!normalizedName) {
      setError(t("productForm.errorNameRequired"));
      return;
    }

    if (formData.price === "" || Number.isNaN(normalizedPrice)) {
      setError(t("productForm.errorPriceRequired"));
      return;
    }

    setError("");

    onSubmit({
      ...formData,
      name: normalizedName,
      sku: formData.sku.trim(),
      category: formData.category.trim(),
      status: formData.status || "active",
      image: formData.image.trim(),
      imageSecondary: showSliderFields ? formData.imageSecondary.trim() : "",
      imageThird: showSliderFields ? formData.imageThird.trim() : "",
      badge: formData.badge.trim(),
      price: normalizedPrice,
      oldPrice: toNumberValue(formData.oldPrice),
      stock: toNumberValue(formData.stock),
      rating: toNumberValue(formData.rating, 4.5),
      reviews: toNumberValue(formData.reviews),
    });
  };

  return (
    <div className="admin-modal-backdrop" onClick={onClose}>
      <form
        className="admin-modal"
        onSubmit={handleSubmit}
        onClick={(event) => event.stopPropagation()}
      >
        <h3>
          {mode === "create"
            ? t("productForm.createTitle")
            : t("productForm.editTitle")}
        </h3>
        <p>
          {mode === "create"
            ? t("productForm.createDescription")
            : t("productForm.editDescription")}
        </p>

        <div className="admin-modal-grid">
          <input
            className="admin-input full"
            placeholder={t("productForm.placeholderName")}
            value={formData.name}
            onChange={(event) => handleChange("name", event.target.value)}
          />
          <input
            className="admin-input full"
            placeholder={t("productForm.placeholderImageUrl")}
            value={formData.image}
            onChange={(event) => handleChange("image", event.target.value)}
          />
          <button
            type="button"
            className="admin-button-ghost full"
            onClick={() => setShowSliderFields((current) => !current)}
          >
            {showSliderFields
              ? t("productForm.sliderButtonHide")
              : t("productForm.sliderButtonShow")}
          </button>
          {showSliderFields ? (
            <>
              <input
                className="admin-input full"
                placeholder={t("productForm.placeholderSecondImageUrl")}
                value={formData.imageSecondary}
                onChange={(event) => handleChange("imageSecondary", event.target.value)}
              />
              <input
                className="admin-input full"
                placeholder={t("productForm.placeholderThirdImageUrl")}
                value={formData.imageThird}
                onChange={(event) => handleChange("imageThird", event.target.value)}
              />
            </>
          ) : null}
          <input
            className="admin-input"
            placeholder={t("productForm.placeholderSku")}
            value={formData.sku}
            onChange={(event) => handleChange("sku", event.target.value)}
          />
          <input
            className="admin-input"
            list="product-category-options"
            placeholder={t("productForm.placeholderCategory")}
            value={formData.category}
            onChange={(event) => handleChange("category", event.target.value)}
          />
          <datalist id="product-category-options">
            {categories.map((category) => (
              <option key={category} value={category} />
            ))}
          </datalist>
          <input
            className="admin-input"
            type="number"
            min="0"
            placeholder={t("productForm.placeholderPrice")}
            value={formData.price}
            onChange={(event) => handleChange("price", event.target.value)}
          />
          <input
            className="admin-input"
            type="number"
            min="0"
            placeholder={t("productForm.placeholderOldPrice")}
            value={formData.oldPrice}
            onChange={(event) => handleChange("oldPrice", event.target.value)}
          />
          <input
            className="admin-input"
            type="number"
            min="0"
            placeholder={t("productForm.placeholderStock")}
            value={formData.stock}
            onChange={(event) => handleChange("stock", event.target.value)}
          />
          <select
            className="admin-select"
            value={formData.status}
            onChange={(event) => handleChange("status", event.target.value)}
          >
            {statuses.map((status) => (
              <option key={status.value} value={status.value}>
                {t(`inventory.status.${status.value}`, {
                  defaultValue: status.value,
                })}
              </option>
            ))}
          </select>
          <input
            className="admin-input full"
            placeholder={t("productForm.placeholderBadge")}
            value={formData.badge}
            onChange={(event) => handleChange("badge", event.target.value)}
          />
          <input
            className="admin-input"
            type="number"
            step="0.1"
            min="0"
            max="5"
            placeholder={t("productForm.placeholderRating")}
            value={formData.rating}
            onChange={(event) => handleChange("rating", event.target.value)}
          />
          <input
            className="admin-input"
            type="number"
            min="0"
            placeholder={t("productForm.placeholderReviews")}
            value={formData.reviews}
            onChange={(event) => handleChange("reviews", event.target.value)}
          />
        </div>

        {error ? <p style={{ color: "#c03636" }}>{error}</p> : null}

        <div className="admin-modal-actions">
          <button type="button" className="admin-button-ghost" onClick={onClose}>
            {t("common.cancel")}
          </button>
          <button type="submit" className="admin-button">
            {mode === "create" ? t("common.save") : t("productForm.update")}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductFormModal;
