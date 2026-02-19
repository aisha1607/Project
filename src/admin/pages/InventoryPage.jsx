import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import ConfirmModal from "../components/ConfirmModal";
import ProductFormModal from "../components/ProductFormModal";
import ToastStack from "../components/ToastStack";
import { productStatuses } from "../data/mockData";
import { useProduct } from "../../context/productContext";

const PAGE_SIZE = 6;

const LANGUAGE_OPTIONS = [
  { value: "ru" },
  { value: "en" },
  { value: "ky" },
];

const CURRENCY_BY_LANGUAGE = {
  ru: { locale: "ru-RU", currency: "RUB" },
  en: { locale: "en-US", currency: "USD" },
  ky: { locale: "ky-KG", currency: "KGS" },
};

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

const InventoryPage = () => {
  const { t, i18n } = useTranslation();
  const {
    products,
    productsLoading,
    productsError,
    refreshProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  } = useProduct();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [isSaving, setIsSaving] = useState(false);
  const [formModal, setFormModal] = useState({
    open: false,
    mode: "create",
    product: null,
  });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastIdRef = useRef(0);

  const currentLanguage = normalizeLanguage(i18n.resolvedLanguage || i18n.language);

  const currencyFormatter = useMemo(() => {
    const currencyConfig = CURRENCY_BY_LANGUAGE[currentLanguage] || CURRENCY_BY_LANGUAGE.ru;

    return new Intl.NumberFormat(currencyConfig.locale, {
      style: "currency",
      currency: currencyConfig.currency,
      maximumFractionDigits: 0,
    });
  }, [currentLanguage]);

  const statusLabelMap = useMemo(
    () =>
      productStatuses.reduce((accumulator, status) => {
        accumulator[status.value] = t(`inventory.status.${status.value}`, {
          defaultValue: status.value,
        });
        return accumulator;
      }, {}),
    [t],
  );

  const pushToast = (message, type = "success") => {
    toastIdRef.current += 1;
    const id = toastIdRef.current;
    setToasts((current) => [...current, { id, message, type }]);

    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 2800);
  };

  const safeProducts = Array.isArray(products) ? products : [];

  const categories = useMemo(
    () =>
      Array.from(
        new Set(safeProducts.map((product) => product.category).filter(Boolean)),
      ).sort(),
    [safeProducts],
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = search.trim().toLowerCase();

    return safeProducts.filter((product) => {
      const productName = String(product.name || "").toLowerCase();
      const productSku = String(product.sku || "").toLowerCase();

      const matchesQuery =
        normalizedQuery.length === 0 ||
        productName.includes(normalizedQuery) ||
        productSku.includes(normalizedQuery);
      const matchesCategory =
        categoryFilter === "all" || product.category === categoryFilter;
      const matchesStatus = statusFilter === "all" || product.status === statusFilter;

      return matchesQuery && matchesCategory && matchesStatus;
    });
  }, [safeProducts, search, categoryFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const closeFormModal = () => {
    setFormModal({ open: false, mode: "create", product: null });
  };

  const handleLanguageChange = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  const handleSaveProduct = async (nextProduct) => {
    const normalizedName = String(nextProduct?.name || "").trim();
    const normalizedPrice = Number(nextProduct?.price);

    if (!normalizedName || Number.isNaN(normalizedPrice)) {
      pushToast(t("inventory.validationNamePrice"), "info");
      return;
    }

    try {
      setIsSaving(true);
      if (formModal.mode === "create") {
        const created = await createProduct(nextProduct);
        pushToast(
          t("inventory.toastProductAdded", {
            name: created?.name || normalizedName,
          }),
        );
        closeFormModal();
        return;
      }

      const productId = formModal.product?.id ?? nextProduct?.id;
      if (!productId) {
        throw new Error("Product id is required for edit mode");
      }

      const updated = await updateProduct(productId, nextProduct);
      pushToast(
        t("inventory.toastProductUpdated", {
          name: updated?.name || normalizedName,
        }),
      );
      closeFormModal();
    } catch (error) {
      console.error("Failed to save product:", error);
      pushToast(t("inventory.toastSaveFailed"), "info");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) {
      return;
    }

    try {
      await deleteProduct(deleteTarget.id);
      pushToast(
        t("inventory.toastProductDeleted", {
          name: deleteTarget.name,
        }),
        "info",
      );
      setDeleteTarget(null);
    } catch (error) {
      console.error("Failed to delete product:", error);
      pushToast(t("inventory.toastDeleteFailed"), "info");
    }
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <section className="admin-page">
      <article className="admin-panel">
        <header className="admin-panel-head">
          <div>
            <h2 className="admin-panel-title">{t("inventory.title")}</h2>
            <p className="admin-panel-subtitle">{t("inventory.subtitle")}</p>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <select
              className="admin-select"
              aria-label={t("common.language")}
              title={t("common.language")}
              value={currentLanguage}
              onChange={handleLanguageChange}
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(`language.${option.value}`)}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="admin-button"
              disabled={isSaving || productsLoading}
              onClick={() => setFormModal({ open: true, mode: "create", product: null })}
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              <FiPlus size={16} />
              {t("common.addProduct")}
            </button>
          </div>
        </header>

        <div className="admin-controls">
          <input
            className="admin-input"
            placeholder={t("inventory.searchByNameOrSku")}
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />
          <select
            className="admin-select"
            value={categoryFilter}
            onChange={(event) => {
              setCategoryFilter(event.target.value);
              setPage(1);
            }}
          >
            <option value="all">{t("inventory.allCategories")}</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <select
            className="admin-select"
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value);
              setPage(1);
            }}
          >
            <option value="all">{t("inventory.allStatuses")}</option>
            {productStatuses.map((status) => (
              <option key={status.value} value={status.value}>
                {statusLabelMap[status.value] || status.value}
              </option>
            ))}
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{t("common.name")}</th>
                <th>{t("common.sku")}</th>
                <th>{t("common.price")}</th>
                <th>{t("common.stock")}</th>
                <th>{t("common.category")}</th>
                <th>{t("common.status")}</th>
                <th>{t("common.actions")}</th>
              </tr>
            </thead>
            <tbody>
              {productsLoading ? (
                <tr>
                  <td colSpan={7} className="admin-empty">
                    {t("inventory.loadingProducts")}
                  </td>
                </tr>
              ) : productsError ? (
                <tr>
                  <td colSpan={7} className="admin-empty">
                    <div style={{ display: "grid", gap: 8 }}>
                      <span>{t("inventory.loadFailed")}</span>
                      <button
                        type="button"
                        className="admin-button-ghost"
                        onClick={refreshProducts}
                      >
                        {t("common.retry")}
                      </button>
                    </div>
                  </td>
                </tr>
              ) : paginatedProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="admin-empty">
                    {t("inventory.emptyByFilters")}
                  </td>
                </tr>
              ) : (
                paginatedProducts.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="admin-cell-main">
                        <strong>{product.name}</strong>
                        <span>
                          {t("inventory.updatedAt", {
                            date: product.updatedAt || t("inventory.noDate"),
                          })}
                        </span>
                      </div>
                    </td>
                    <td>{product.sku}</td>
                    <td>{currencyFormatter.format(product.price)}</td>
                    <td>{product.stock}</td>
                    <td>{product.category}</td>
                    <td>
                      <span className={`admin-status ${product.status}`}>
                        {statusLabelMap[product.status] || product.status}
                      </span>
                    </td>
                    <td>
                      <div className="admin-actions">
                        <button
                          type="button"
                          onClick={() =>
                            setFormModal({
                              open: true,
                              mode: "edit",
                              product,
                            })
                          }
                          title={t("common.edit")}
                          aria-label={t("common.edit")}
                        >
                          <FiEdit2 size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(product)}
                          title={t("common.delete")}
                          aria-label={t("common.delete")}
                        >
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <footer className="admin-pagination">
          <span>
            {t("inventory.shownCount", {
              shown: paginatedProducts.length,
              total: filteredProducts.length,
            })}
          </span>
          <div className="admin-pagination-controls">
            {pageNumbers.map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                className={pageNumber === safePage ? "is-active" : ""}
                onClick={() => setPage(pageNumber)}
              >
                {pageNumber}
              </button>
            ))}
          </div>
        </footer>
      </article>

      {formModal.open ? (
        <ProductFormModal
          key={formModal.mode === "edit" ? formModal.product?.id : "create"}
          mode={formModal.mode}
          product={formModal.product}
          categories={categories}
          statuses={productStatuses}
          onSubmit={handleSaveProduct}
          onClose={closeFormModal}
        />
      ) : null}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={t("inventory.deleteTitle")}
        description={
          deleteTarget
            ? t("inventory.deleteDescription", {
                name: deleteTarget.name,
              })
            : ""
        }
        confirmText={t("common.delete")}
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
      />

      <ToastStack
        toasts={toasts}
        onClose={(toastId) =>
          setToasts((current) => current.filter((toast) => toast.id !== toastId))
        }
      />
    </section>
  );
};

export default InventoryPage;
