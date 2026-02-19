import React from "react";
import { useTranslation } from "react-i18next";
import styles from "./Checkout.module.scss";

const Checkout = () => {
  const { t } = useTranslation();

  return (
    <div className={styles["checkout-container"]}>
      <div className={styles["checkout-grid"]}>
        <section className={styles["shipping-section"]}>
          <h2>{t("checkout.title")}</h2>
          <div className={styles["input-group"]}>
            <input type="text" placeholder={t("checkout.streetAddress")} />
          </div>
          <div className={`${styles["input-group"]} ${styles.half}`}>
            <input type="text" placeholder={t("checkout.city")} />
            <input type="text" placeholder={t("checkout.zipCode")} />
          </div>

          <h3>{t("checkout.paymentMethod")}</h3>
          <div className={styles["payment-options"]}>
            <label className={styles.option}>
              <input type="radio" name="payment" defaultChecked />
              <span>{t("checkout.creditCard")}</span>
            </label>
            <label className={styles.option}>
              <input type="radio" name="payment" />
              <span>{t("checkout.paypal")}</span>
            </label>
          </div>
        </section>

        <aside className={styles["order-summary"]}>
          <h3>{t("checkout.yourOrder")}</h3>
          <div className={styles.item}>
            <div className={styles["item-info"]}>
              <img src="https://via.placeholder.com/70" alt="product" />
              <div>
                <p className={styles.name}>{t("checkout.sampleProduct")}</p>
                <p className={styles.qty}>{t("checkout.qty", { count: 1 })}</p>
              </div>
            </div>
            <p className={styles.price}>$450</p>
          </div>

          <div className={styles.totals}>
            <div className={styles.row}>
              <span>{t("checkout.subtotal")}</span>
              <span>$450</span>
            </div>
            <div className={styles.row}>
              <span>{t("checkout.shipping")}</span>
              <span>$20</span>
            </div>
            <div className={`${styles.row} ${styles["grand-total"]}`}>
              <span>{t("checkout.total")}</span>
              <span>$470</span>
            </div>
          </div>
          <button className={styles["btn-submit"]}>{t("checkout.placeOrder")}</button>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
