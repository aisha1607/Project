import axios from "axios";

const ORDERS_API_URL =
  import.meta.env.VITE_ORDERS_API ||
  "https://69904664dcc9a4df204c4bda.mockapi.io/orders";

const toStringValue = (value) =>
  typeof value === "string" ? value.trim() : "";

const toNumberValue = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const normalizeOrderItems = (items) => {
  if (!Array.isArray(items)) {
    return [];
  }

  return items.map((item, index) => ({
    productId:
      String(item?.productId || item?.id || item?.sku || `item-${index + 1}`),
    name: toStringValue(item?.name) || `Item ${index + 1}`,
    quantity: toNumberValue(item?.quantity ?? item?.qty, 1),
    price: toNumberValue(item?.price),
  }));
};

const getItemsCount = (items) =>
  items.reduce((total, item) => total + toNumberValue(item?.quantity), 0);

const normalizeOrder = (order) => {
  const id = String(order?.id || "");
  const items = normalizeOrderItems(order?.items);
  const phoneNumber =
    toStringValue(order?.phoneNumber) || toStringValue(order?.phone);
  const totalPrice = toNumberValue(order?.totalPrice ?? order?.total);

  return {
    id,
    number: toStringValue(order?.number) || (id ? `ORD-${id}` : "ORD-NEW"),
    customerName: toStringValue(order?.customerName) || "Unknown",
    phoneNumber,
    items,
    totalPrice,
    status: toStringValue(order?.status) || "new",
    createdAt: toStringValue(order?.createdAt) || new Date().toISOString(),
    userId: toStringValue(order?.userId),

    // Compatibility fields for existing UI code.
    phone: phoneNumber || "-",
    total: totalPrice,
    itemsCount: getItemsCount(items),
  };
};

const buildOrderPayload = (order) => {
  const items = normalizeOrderItems(order?.items);

  return {
    customerName: toStringValue(order?.customerName),
    phoneNumber: toStringValue(order?.phoneNumber),
    items,
    totalPrice: toNumberValue(order?.totalPrice),
    status: toStringValue(order?.status) || "new",
    createdAt: toStringValue(order?.createdAt) || new Date().toISOString(),
    userId: toStringValue(order?.userId),
  };
};

export const fetchOrders = async () => {
  const { data } = await axios.get(ORDERS_API_URL);
  const orders = Array.isArray(data) ? data : [];
  return orders.map(normalizeOrder);
};

export const createOrder = async (order) => {
  const payload = buildOrderPayload(order);
  const { data } = await axios.post(ORDERS_API_URL, payload);
  return normalizeOrder(data);
};

export const updateOrderStatus = async (id, status) => {
  const { data } = await axios.patch(`${ORDERS_API_URL}/${id}`, {
    status: toStringValue(status) || "new",
  });

  return normalizeOrder(data);
};

// Backward-compatible aliases.
export const fetchOrdersApi = fetchOrders;
export const createOrderApi = createOrder;
export const updateOrderStatusApi = updateOrderStatus;
