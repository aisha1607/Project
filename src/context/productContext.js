import {
  createContext,
  createElement,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  createProduct as createProductRequest,
  deleteProduct as deleteProductRequest,
  fetchProducts,
  updateProduct as updateProductRequest,
} from "../api/productApi";

export const ProductContext = createContext(null);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productsError, setProductsError] = useState("");

  const refreshProducts = async () => {
    setProductsLoading(true);
    setProductsError("");

    try {
      const data = await fetchProducts();
      setProducts(Array.isArray(data) ? data : []);
      return data;
    } catch (error) {
      console.error("Failed to load products:", error);
      setProductsError("Failed to load products. Please try again.");
      return [];
    } finally {
      setProductsLoading(false);
    }
  };

  const createProduct = async (productData) => {
    const createdProduct = await createProductRequest(productData);
    setProducts((currentProducts) => [createdProduct, ...currentProducts]);
    return createdProduct;
  };

  const updateProduct = async (id, productData) => {
    const updatedProduct = await updateProductRequest(id, productData);

    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        String(product.id) === String(id) ? updatedProduct : product,
      ),
    );

    return updatedProduct;
  };

  const deleteProduct = async (id) => {
    await deleteProductRequest(id);
    setProducts((currentProducts) =>
      currentProducts.filter((product) => String(product.id) !== String(id)),
    );
  };

  useEffect(() => {
    refreshProducts();
  }, []);

  return createElement(
    ProductContext.Provider,
    {
      value: {
        products,
        productsLoading,
        productsError,
        refreshProducts,
        createProduct,
        updateProduct,
        deleteProduct,
      },
    },
    children,
  );
};

export const useProduct = () => {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error("useProduct must be used inside ProductContext provider");
  }

  return context;
};
