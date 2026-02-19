import React from "react";
import scss from "./Contact.module.scss";
import { useTranslation } from "react-i18next";
import whatsApp from "../../assets/whatsapp-circle (1).svg";
import instagram from "../../assets/instagram-circle.svg";
import address from "../../assets/marker (4).svg";
import clock from "../../assets/clock-three.svg";

const Contact = () => {
  const { t } = useTranslation();

  return (
    <div className={scss.contact_text}>
      <div className={scss.contacts}>
        {/* <img
          src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=2600&q=90"
          alt="Beauty Glow Banner"
        /> */}
        <img
          src="https://i.pinimg.com/1200x/f7/48/87/f748876f877d7781777689910c281f1f.jpg"
          alt=""
        />
        <h1>{t("contact.title")}</h1>
        <p>{t("contact.subtitle")}</p>
      </div>

      <div className={scss.contact}>
        <div className="container">
          <div className={scss.contact1}>
            <div className={`${scss.contact2} ${scss.whatsapp_pulse}`}>
              <img src={whatsApp} alt="WhatsApp" />
              <h2>{t("contact.whatsapp")}</h2>
              <h3>+996-708-432-345</h3>
            </div>

            <div className={`${scss.contact2} ${scss.instagram_pulse}`}>
              <img src={instagram} alt="Instagram" />
              <h2>{t("contact.instagram")}</h2>
              <h3>lav_skin</h3>
            </div>

            <div className={`${scss.contact2} ${scss.address_pulse}`}>
              <img src={address} alt={t("contact.addressTitle")} />
              <h2>{t("contact.addressTitle")}</h2>
              <h3>{t("footer.address")}</h3>
            </div>

            <div className={`${scss.contact2} ${scss.hours_pulse}`}>
              <img src={clock} alt={t("contact.hours")} />
              <h2>{t("contact.hours")}</h2>
              <h3>{t("contact.hoursValue")}</h3>
            </div>
          </div>

          <h2 style={{ marginTop: "50px", marginBottom: "20px" }}>
            {t("contact.location")}
          </h2>

          <div className={scss.in}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2923.70425785006!2d74.61219607590248!3d42.87915507114967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389eb7c1775f0a0d%3A0x6a0589d892d3c90!2z0KbQo9CcIOKAnNCQ0LnRh9Kv0YDQtdC64oCd!5e0!3m2!1sru!2skg!4v1700000000000"
              allowFullScreen=""
              loading="lazy"
            ></iframe>

            <div className={scss.contact3}>
              <form>
                <div className={scss.field}>
                  <input type="text" id="name" required />
                  <label htmlFor="name">{t("contact.name")}</label>
                </div>

                <div className={scss.field}>
                  <input type="tel" id="phone" required />
                  <label htmlFor="phone">{t("contact.phone")}</label>
                </div>

                <div className={scss.in1}>
                  <div className={scss.field}>
                    <input type="text" id="message" required />
                    <label htmlFor="message">{t("contact.message")}</label>
                  </div>

                  <button type="submit">{t("contact.submit")}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
