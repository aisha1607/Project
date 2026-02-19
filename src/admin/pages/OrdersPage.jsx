import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import ToastStack from "../components/ToastStack";
import { useOrder } from "../../context/orderContext";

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

const CURRENCY_BY_LANGUAGE = {
  ru: { locale: "ru-RU", currency: "RUB" },
  en: { locale: "en-US", currency: "USD" },
  ky: { locale: "ky-KG", currency: "KGS" },
};

const getOrderItems = (order, fallbackLabel) =>
  (Array.isArray(order?.items) ? order.items : []).map((item, index) => ({
    key: `${item?.productId || "item"}-${index}`,
    name: item?.name || fallbackLabel,
    quantity: Number(item?.quantity || item?.qty || 0),
  }));

const getOrderTotal = (order) => Number(order?.totalPrice ?? order?.total ?? 0);

const OrdersPage = () => {
  const { t, i18n } = useTranslation();
  const { orders, ordersLoading, ordersError, refreshOrders, updateOrderStatus } = useOrder();

  const [statusFilter, setStatusFilter] = useState("all");
  const [statusUpdatingId, setStatusUpdatingId] = useState("");
  const [toasts, setToasts] = useState([]);
  const toastIdRef = useRef(0);

  const safeOrders = Array.isArray(orders) ? orders : [];

  const statusOptions = useMemo(
    () => [
      { value: "new", label: t("orders.status.new") },
      { value: "paid", label: t("orders.status.paid") },
      { value: "delivered", label: t("orders.status.delivered") },
      { value: "cancelled", label: t("orders.status.cancelled") },
    ],
    [t],
  );

  const statusLabelMap = useMemo(
    () =>
      statusOptions.reduce((accumulator, status) => {
        accumulator[status.value] = status.label;
        return accumulator;
      }, {}),
    [statusOptions],
  );

  const currentLanguage = normalizeLanguage(i18n.resolvedLanguage || i18n.language);
  const currencyConfig = CURRENCY_BY_LANGUAGE[currentLanguage] || CURRENCY_BY_LANGUAGE.ru;

  const currencyFormatter = useMemo(
    () =>
      new Intl.NumberFormat(currencyConfig.locale, {
        style: "currency",
        currency: currencyConfig.currency,
        maximumFractionDigits: 0,
      }),
    [currencyConfig.currency, currencyConfig.locale],
  );

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(currencyConfig.locale, {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    [currencyConfig.locale],
  );

  const formatOrderDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value || "-";
    }

    return dateFormatter.format(date);
  };

  const pushToast = (message) => {
    toastIdRef.current += 1;
    const id = toastIdRef.current;
    setToasts((current) => [...current, { id, message, type: "info" }]);

    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 2500);
  };

  const filteredOrders = useMemo(() => {
    if (statusFilter === "all") {
      return safeOrders;
    }

    return safeOrders.filter((order) => order.status === statusFilter);
  }, [safeOrders, statusFilter]);

  const handleStatusChange = async (orderId, nextStatus) => {
    const currentOrder = safeOrders.find((order) => String(order.id) === String(orderId));

    if (!currentOrder || currentOrder.status === nextStatus) {
      return;
    }

    try {
      setStatusUpdatingId(String(orderId));
      const updatedOrder = await updateOrderStatus(orderId, nextStatus);
      pushToast(
        t("orders.statusSaved", {
          number: updatedOrder.number,
          status: statusLabelMap[nextStatus] || nextStatus,
        }),
      );
    } catch (error) {
      console.error("Failed to update order status:", error);
      pushToast(t("orders.statusSaveFailed"));
    } finally {
      setStatusUpdatingId("");
    }
  };

  return (
    <section className="admin-page">
      <article className="admin-panel">
        <header className="admin-panel-head">
          <div>
            <h2 className="admin-panel-title">{t("orders.title")}</h2>
            <p className="admin-panel-subtitle">{t("orders.subtitle")}</p>
          </div>

          <select
            className="admin-select"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">{t("orders.allStatuses")}</option>
            {statusOptions.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </header>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{t("orders.tableOrderId")}</th>
                <th>{t("orders.tableCustomer")}</th>
                <th>{t("orders.tableItems")}</th>
                <th>{t("orders.tableAmount")}</th>
                <th>{t("orders.tableDate")}</th>
                <th>{t("orders.tableStatus")}</th>
              </tr>
            </thead>
            <tbody>
              {ordersLoading ? (
                <tr>
                  <td colSpan={6} className="admin-empty">
                    {t("orders.loading")}
                  </td>
                </tr>
              ) : ordersError ? (
                <tr>
                  <td colSpan={6} className="admin-empty">
                    <div style={{ display: "grid", gap: 8 }}>
                      <span>{t("orders.loadFailed")}</span>
                      <button
                        type="button"
                        className="admin-button-ghost"
                        onClick={() => refreshOrders()}
                      >
                        {t("common.retry")}
                      </button>
                    </div>
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="admin-empty">
                    {t("orders.emptyByFilter")}
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const orderItems = getOrderItems(order, t("orders.fallbackItem"));

                  return (
                    <tr key={order.id}>
                      <td>
                        <div className="admin-cell-main">
                          <strong>{order.number || `ORD-${order.id}`}</strong>
                          <span>{`${t("orders.idPrefix")}: ${order.id}`}</span>
                        </div>
                      </td>
                      <td>
                        <div className="admin-cell-main">
                          <strong>{order.customerName || "-"}</strong>
                          <span>{order.phoneNumber || order.phone || "-"}</span>
                        </div>
                      </td>
                      <td>
                        {orderItems.length === 0
                          ? "-"
                          : orderItems.map((item) => (
                              <div key={item.key}>
                                {`${item.name} x ${item.quantity}`}
                              </div>
                            ))}
                      </td>
                      <td>{currencyFormatter.format(getOrderTotal(order))}</td>
                      <td>{formatOrderDate(order.createdAt)}</td>
                      <td>
                        <select
                          className="admin-select"
                          value={order.status}
                          disabled={statusUpdatingId === String(order.id)}
                          onChange={(event) =>
                            handleStatusChange(order.id, event.target.value)
                          }
                        >
                          {statusOptions.map((status) => (
                            <option key={status.value} value={status.value}>
                              {status.label}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </article>

      <ToastStack
        toasts={toasts}
        onClose={(toastId) =>
          setToasts((current) => current.filter((toast) => toast.id !== toastId))
        }
      />
    </section>
  );
};

export default OrdersPage;
