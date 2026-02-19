import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  createOrder as createOrderRequest,
  fetchOrders as fetchOrdersRequest,
  updateOrderStatus as updateOrderStatusRequest,
} from "../api/orderApi";

const ORDER_AUTO_REFRESH_MS = 30000;

const OrderContext = createContext(null);

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");

  const refreshOrders = async ({ silent = false } = {}) => {
    if (!silent) {
      setOrdersLoading(true);
    }

    setOrdersError("");

    try {
      const nextOrders = await fetchOrdersRequest();
      setOrders(nextOrders);
      return nextOrders;
    } catch (error) {
      console.error("Failed to load orders:", error);
      setOrdersError("Failed to load orders. Please try again.");
      return [];
    } finally {
      if (!silent) {
        setOrdersLoading(false);
      }
    }
  };

  const createOrder = async (orderData) => {
    const createdOrder = await createOrderRequest(orderData);
    setOrders((currentOrders) => [createdOrder, ...currentOrders]);
    return createdOrder;
  };

  const updateOrderStatus = async (id, status) => {
    const updatedOrder = await updateOrderStatusRequest(id, status);

    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        String(order.id) === String(id) ? updatedOrder : order,
      ),
    );

    return updatedOrder;
  };

  useEffect(() => {
    refreshOrders();

    const intervalId = window.setInterval(() => {
      refreshOrders({ silent: true });
    }, ORDER_AUTO_REFRESH_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const value = useMemo(
    () => ({
      orders,
      ordersLoading,
      ordersError,
      refreshOrders,
      createOrder,
      updateOrderStatus,
    }),
    [orders, ordersLoading, ordersError],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};

export const useOrder = () => {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error("useOrder must be used within an OrderProvider");
  }

  return context;
};

