import React, { useEffect, useMemo, useState } from "react";
import { ProductContext } from "./productContext";
import {
  createProduct as apiCreateProduct,
  deleteProduct as apiDeleteProduct,
  fetchProducts,
  updateProduct as apiUpdateProduct,
} from "../api/productApi";

const CART_STORAGE_KEY = "pulsar-cart";
const FAVORITES_STORAGE_KEY = "pulsar-favorites";

const getInitialCartItems = () => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) {
      return [];
    }

    const parsed = JSON.parse(savedCart);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const getInitialFavoriteIds = () => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const savedFavorites = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!savedFavorites) {
      return [];
    }

    const parsed = JSON.parse(savedFavorites);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map((id) => String(id));
  } catch {
    return [];
  }
};

const MainContext = ({ children }) => {
  const [cartItems, setCartItems] = useState(getInitialCartItems);
  const [favoriteIds, setFavoriteIds] = useState(getInitialFavoriteIds);
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const refreshProducts = async () => {
    try {
      setProductsLoading(true);
      setProductsError("");
      const nextProducts = await fetchProducts();
      setProducts(nextProducts);
      return nextProducts;
    } catch (error) {
      console.error("Failed to load products:", error);
      setProductsError("Failed to load products. Please try again.");
      return [];
    } finally {
      setProductsLoading(false);
    }
  };

  useEffect(() => {
    refreshProducts();
  }, []);

  const addToCart = (product, quantity = 1) => {
    if (!product?.id || quantity <= 0) {
      return;
    }

    setCartItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === product.id);

      if (existing) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          category: product.category,
          price: Number(product.price) || 0,
          inStock: product.inStock !== false,
          quantity,
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    );
  };

  const updateQuantity = (productId, quantity) => {
    setCartItems((currentItems) =>
      currentItems.flatMap((item) => {
        if (item.id !== productId) {
          return [item];
        }

        if (quantity <= 0) {
          return [];
        }

        return [{ ...item, quantity }];
      }),
    );
  };

  const increaseQuantity = (productId) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  };

  const decreaseQuantity = (productId) => {
    setCartItems((currentItems) =>
      currentItems.flatMap((item) => {
        if (item.id !== productId) {
          return [item];
        }

        if (item.quantity <= 1) {
          return [];
        }

        return [{ ...item, quantity: item.quantity - 1 }];
      }),
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  const subtotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  );

  const shipping = subtotal > 0 ? 5 : 0;
  const total = subtotal + shipping;

  const getItemQuantity = (productId) => {
    const found = cartItems.find((item) => item.id === productId);
    return found ? found.quantity : 0;
  };

  const isFavorite = (productId) =>
    favoriteIds.includes(String(productId));

  const toggleFavorite = (productOrId) => {
    const targetId =
      typeof productOrId === "object" ? productOrId?.id : productOrId;
    const normalizedId = String(targetId || "");

    if (!normalizedId) {
      return;
    }

    setFavoriteIds((current) =>
      current.includes(normalizedId)
        ? current.filter((id) => id !== normalizedId)
        : [...current, normalizedId],
    );
  };

  const createProduct = async (product) => {
    const created = await apiCreateProduct(product);
    setProducts((current) => [created, ...current]);
    return created;
  };

  const updateProduct = async (id, product) => {
    const updated = await apiUpdateProduct(id, product);
    setProducts((current) =>
      current.map((item) =>
        String(item.id) === String(updated.id ?? id) ? updated : item,
      ),
    );
    return updated;
  };

  const deleteProduct = async (id) => {
    await apiDeleteProduct(id);
    setProducts((current) =>
      current.filter((item) => String(item.id) !== String(id)),
    );
    setFavoriteIds((current) =>
      current.filter((favoriteId) => String(favoriteId) !== String(id)),
    );
  };

  const values = {
    cartItems,
    cartCount,
    subtotal,
    shipping,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    getItemQuantity,
    favoriteIds,
    isFavorite,
    toggleFavorite,
    products,
    productsLoading,
    productsError,
    refreshProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  };

  return (
    <div>
      <ProductContext.Provider value={values}>
        {children}
      </ProductContext.Provider>
    </div>
  );
};

export default MainContext;


