import axios from "axios";
import { initialProducts } from "../admin/data/mockData";

const PRODUCTS_API_URL =
  import.meta.env.VITE_PRODUCTS_API ||
  "https://6961e92cd9d64c761906786f.mockapi.io/parfume";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1541643600914-78b084683601";

const fallbackState = {
  warnedFetch: false,
  warnedMutations: false,
};

const toStringValue = (value) =>
  typeof value === "string" ? value.trim() : "";

const toNumberValue = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const isBoolean = (value) => typeof value === "boolean";

const shouldUseLocalFallback = (error) => {
  const statusCode = error?.response?.status;
  return statusCode === 404 || statusCode === 500 || !statusCode;
};

const warnFetchFallback = (error) => {
  if (fallbackState.warnedFetch) {
    return;
  }

  fallbackState.warnedFetch = true;
  console.warn(
    `Products API unavailable (${error?.response?.status || "network"}). Using local fallback data.`,
  );
};

const warnMutationFallback = (action, error) => {
  if (fallbackState.warnedMutations) {
    return;
  }

  fallbackState.warnedMutations = true;
  console.warn(
    `Products API ${action} unavailable (${error?.response?.status || "network"}). Applying local-only changes.`,
  );
};

const getNormalizedLocalProducts = () =>
  initialProducts.map((product, index) => normalizeProduct(product, index));

const mergeProducts = (apiProducts, localProducts) => {
  const byId = new Map();

  apiProducts.forEach((product) => {
    byId.set(String(product.id), product);
  });

  // Prefer local products for id collisions so hand-added mock items stay visible.
  localProducts.forEach((product) => {
    byId.set(String(product.id), product);
  });

  return Array.from(byId.values());
};

const normalizeProduct = (product, index = 0) => {
  const stock = toNumberValue(product?.stock);
  const inStock = isBoolean(product?.inStock) ? product.inStock : stock > 0;
  const image = toStringValue(product?.image) || DEFAULT_IMAGE;
  const imageSecondary =
    toStringValue(product?.imageSecondary) || toStringValue(product?.image2);
  const imageThird =
    toStringValue(product?.imageThird) || toStringValue(product?.image3);

  return {
    id:
      typeof product?.id === "string" || typeof product?.id === "number"
        ? String(product.id)
        : `local-${index + 1}`,
    name: toStringValue(product?.name),
    sku: toStringValue(product?.sku) || `SKU-${index + 1}`,
    category: toStringValue(product?.category) || "Uncategorized",
    status: toStringValue(product?.status) || "active",
    price: toNumberValue(product?.price),
    oldPrice: toNumberValue(product?.oldPrice),
    stock,
    inStock,
    image,
    imageSecondary,
    imageThird,
    badge: toStringValue(product?.badge),
    rating: toNumberValue(product?.rating, 4.5),
    reviews: toNumberValue(product?.reviews),
    updatedAt:
      toStringValue(product?.updatedAt) ||
      new Date().toISOString().slice(0, 10),
  };
};

const buildProductPayload = (product) => {
  const imageSecondary =
    toStringValue(product?.imageSecondary) || toStringValue(product?.image2);
  const imageThird =
    toStringValue(product?.imageThird) || toStringValue(product?.image3);

  return {
    name: toStringValue(product?.name),
    sku: toStringValue(product?.sku),
    category: toStringValue(product?.category),
    status: toStringValue(product?.status) || "active",
    price: toNumberValue(product?.price),
    oldPrice: toNumberValue(product?.oldPrice),
    stock: toNumberValue(product?.stock),
    inStock:
      typeof product?.inStock === "boolean"
        ? product.inStock
        : toNumberValue(product?.stock) > 0,
    image: toStringValue(product?.image) || DEFAULT_IMAGE,
    imageSecondary,
    image2: imageSecondary,
    imageThird,
    image3: imageThird,
    badge: toStringValue(product?.badge),
    rating: toNumberValue(product?.rating, 4.5),
    reviews: toNumberValue(product?.reviews),
    updatedAt: new Date().toISOString().slice(0, 10),
  };
};

export const fetchProducts = async () => {
  const localProducts = getNormalizedLocalProducts();

  try {
    const { data } = await axios.get(PRODUCTS_API_URL);
    const products = Array.isArray(data) ? data : [];
    const normalizedApiProducts = products.map((product, index) =>
      normalizeProduct(product, index),
    );
    return mergeProducts(normalizedApiProducts, localProducts);
  } catch (error) {
    if (!shouldUseLocalFallback(error)) {
      throw error;
    }

    warnFetchFallback(error);
    return localProducts;
  }
};

export const createProduct = async (product) => {
  const payload = buildProductPayload(product);

  try {
    const { data } = await axios.post(PRODUCTS_API_URL, payload);
    return normalizeProduct(data);
  } catch (error) {
    if (!shouldUseLocalFallback(error)) {
      throw error;
    }

    warnMutationFallback("create", error);
    return normalizeProduct({ ...payload, id: `local-${Date.now()}` });
  }
};

export const updateProduct = async (id, product) => {
  const payload = buildProductPayload(product);

  try {
    const { data } = await axios.put(`${PRODUCTS_API_URL}/${id}`, payload);
    return normalizeProduct(data);
  } catch (error) {
    if (!shouldUseLocalFallback(error)) {
      throw error;
    }

    warnMutationFallback("update", error);
    return normalizeProduct({ ...payload, id: String(id) });
  }
};

export const deleteProduct = async (id) => {
  try {
    await axios.delete(`${PRODUCTS_API_URL}/${id}`);
    return id;
  } catch (error) {
    if (!shouldUseLocalFallback(error)) {
      throw error;
    }

    warnMutationFallback("delete", error);
    return id;
  }
};

// Backward-compatible aliases for modules that still import legacy names.
export const createProductApi = createProduct;
export const updateProductApi = updateProduct;
export const deleteProductApi = deleteProduct;
