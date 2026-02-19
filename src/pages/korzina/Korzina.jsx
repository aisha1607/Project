import React from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useProduct } from "../../context/productContext";
import { useTheme } from "../../context/themeContext";
import { useOrder } from "../../context/orderContext";
import { useAuth } from "../../context/AuthProvider";

const formatPrice = (value) => `$${Number(value || 0).toFixed(2)}`;
const CHECKOUT_PHONE_STORAGE_KEY = "checkout-phone";

const Korzina = () => {
  const { t } = useTranslation();
  const { isDark } = useTheme();
  const { user, currentUser } = useAuth();
  const activeUser = currentUser || user;
  const { createOrder } = useOrder();
  const {
    cartItems,
    cartCount,
    subtotal,
    shipping,
    total,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useProduct();
  const [isSubmittingOrder, setSubmittingOrder] = React.useState(false);
  const pageBackground = isDark
    ? {
        background:
          "linear-gradient(90deg, #E8459A 0%, #5B2E4F 50%, #D98AAE 100%)",
      }
    : {
        background:
          "radial-gradient(circle at top left, #ff4da6, transparent 60%), radial-gradient(circle at bottom right, #ff99cc, transparent 60%)",
      };

  const handleCheckout = async () => {
    if (cartItems.length === 0 || isSubmittingOrder) {
      return;
    }

    const defaultName =
      activeUser?.displayName || activeUser?.email?.split("@")[0] || t("cart.guest");
    const customerName = window.prompt(t("cart.promptName"), defaultName)?.trim();
    if (!customerName) {
      return;
    }

    const savedPhone = window.localStorage.getItem(CHECKOUT_PHONE_STORAGE_KEY) || "";
    const defaultPhone = activeUser?.phoneNumber || savedPhone;
    const phoneNumber = window.prompt(t("cart.promptPhone"), defaultPhone)?.trim();
    if (!phoneNumber) {
      return;
    }

    window.localStorage.setItem(CHECKOUT_PHONE_STORAGE_KEY, phoneNumber);

    const items = cartItems.map((item) => ({
      productId: String(item.id),
      name: item.name,
      quantity: Number(item.quantity) || 1,
      price: Number(item.price) || 0,
    }));

    try {
      setSubmittingOrder(true);

      const createdOrder = await createOrder({
        customerName,
        phoneNumber,
        items,
        totalPrice: Number(total.toFixed(2)),
        status: "new",
        createdAt: new Date().toISOString(),
        userId: activeUser?.uid || "",
      });

      clearCart();
      window.alert(
        t("cart.orderPlaced", {
          number: createdOrder.number || createdOrder.id,
        }),
      );
    } catch (error) {
      console.error("Failed to create order:", error);
      window.alert(t("cart.orderFailed"));
    } finally {
      setSubmittingOrder(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <section className="py-10" style={pageBackground}>
        <div className="container px-4 sm:px-5 lg:px-0">
          <div
            className={`mx-auto max-w-2xl rounded-3xl border px-6 py-14 text-center sm:px-8 ${
              isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <h1 className="text-2xl font-black sm:text-3xl">{t("cart.emptyTitle")}</h1>
            <p className={`mt-3 text-sm sm:text-base ${isDark ? "text-white/75" : "text-slate-600"}`}>
              {t("cart.emptyDescription")}
            </p>
            <NavLink
              to="/shop"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-rose-400 px-5 text-sm font-semibold text-black transition-colors hover:bg-rose-300"
            >
              {t("cart.goToCatalog")}
            </NavLink>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 sm:py-10" style={pageBackground}>
      <div className="container px-4 sm:px-5 lg:px-0">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-black sm:text-3xl">{t("cart.title")}</h1>
            <p className={`${isDark ? "text-white/75" : "text-slate-600"}`}>
              {t("cart.itemCount", { count: cartCount })}
            </p>
          </div>

          <button
            type="button"
            onClick={clearCart}
            className={`inline-flex h-10 items-center justify-center rounded-xl border px-4 text-sm font-semibold transition-colors ${
              isDark
                ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
                : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
            }`}
          >
            {t("cart.clearCart")}
          </button>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr,320px]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <article
                key={item.id}
                className={`rounded-2xl border p-4 sm:p-5 ${
                  isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <img src={item.image} alt={item.name} className="h-24 w-24 rounded-xl object-cover" />

                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                        isDark ? "text-rose-200/80" : "text-rose-700"
                      }`}
                    >
                      {item.category}
                    </p>
                    <h3 className="mt-1 truncate text-lg font-bold">{item.name}</h3>
                    <p className={`mt-1 text-sm ${isDark ? "text-white/70" : "text-slate-500"}`}>
                      {t("cart.unitPrice", { price: formatPrice(item.price) })}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      aria-label={t("cart.decreaseQuantity", { name: item.name })}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border text-base font-bold transition-colors ${
                        isDark
                          ? "border-white/20 text-white hover:bg-white/10"
                          : "border-slate-300 text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      -
                    </button>
                    <span className="inline-flex h-9 min-w-10 items-center justify-center rounded-lg bg-rose-400 px-2 text-sm font-bold text-black">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                      aria-label={t("cart.increaseQuantity", { name: item.name })}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border text-base font-bold transition-colors ${
                        isDark
                          ? "border-white/20 text-white hover:bg-white/10"
                          : "border-slate-300 text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div
                  className={`mt-4 flex items-center justify-between border-t pt-4 ${
                    isDark ? "border-white/10" : "border-slate-200"
                  }`}
                >
                  <p className="text-sm font-semibold">
                    {t("cart.totalItem", { price: formatPrice(item.price * item.quantity) })}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm font-semibold text-red-500 transition-opacity hover:opacity-80"
                  >
                    {t("cart.remove")}
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside
            className={`h-fit rounded-2xl border p-5 lg:sticky lg:top-24 ${
              isDark ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <h2 className="text-lg font-black">{t("cart.orderSummary")}</h2>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className={isDark ? "text-white/75" : "text-slate-600"}>{t("cart.subtotal")}</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span className={isDark ? "text-white/75" : "text-slate-600"}>{t("cart.shipping")}</span>
                <strong>{formatPrice(shipping)}</strong>
              </div>
              <div
                className={`flex items-center justify-between border-t pt-3 text-base ${
                  isDark ? "border-white/10" : "border-slate-200"
                }`}
              >
                <span className="font-semibold">{t("cart.total")}</span>
                <strong>{formatPrice(total)}</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={isSubmittingOrder}
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-xl bg-rose-400 px-4 text-sm font-semibold text-black transition-colors hover:bg-rose-300"
            >
              {isSubmittingOrder ? t("cart.creatingOrder") : t("cart.checkout")}
            </button>

            <NavLink
              to="/shop"
              className={`mt-3 inline-flex h-11 w-full items-center justify-center rounded-xl border px-4 text-sm font-semibold transition-colors ${
                isDark
                  ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
                  : "border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
              }`}
            >
              {t("cart.continueShopping")}
            </NavLink>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Korzina;

