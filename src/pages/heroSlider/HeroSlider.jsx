import { useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import styles from "./HeroSlider.module.scss";
import { getHomeSlides } from "../../config/homeSliderConfig";

const PROMO_SLIDES = [
  {
    id: "mega-sale",
    accent: "-50%",
    title: "НА ГЛАВНЫЕ BEAUTY-ХИТЫ",
    subtitle:
      "Флаконы духов, премиальные кремы, сыворотки и помады в единой акции с чистым глянцевым светом.",
    badges: ["Скидки до -50%", "Только оригиналы", "Premium beauty"],
  },
  {
    id: "market-vibe",
    accent: "-40%",
    title: "НА НОВУЮ КОЛЛЕКЦИЮ УХОДА",
    subtitle:
      "Маркетплейс-эстетика: мощная типографика, динамичная композиция и мгновенный переход к покупке.",
    badges: ["Хиты недели", "Быстрая доставка", "Тренд сезона"],
  },
  {
    id: "night-drop",
    accent: "-35%",
    title: "НА ПОДАРОЧНЫЕ BEAUTY-НАБОРЫ",
    subtitle:
      "Минималистичный UI и акционные плашки в стиле крупного e-commerce для дорогого премиального образа.",
    badges: ["Подарки к заказу", "Ограниченный тираж", "Best sellers"],
  },
];

const PRODUCT_ITEMS = [
  {
    id: "perfume",
    name: "Флакон духов",
    discount: "-45%",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "cream",
    name: "Крем для лица",
    discount: "-30%",
    image:
      "https://lovettsundries.com/cdn/shop/files/RosewaterFaceCream.jpg?v=1712859278&width=1200",
  },
  {
    id: "lipstick",
    name: "Помада",
    discount: "-25%",
    image:
      "https://img01.ztat.net/article/spp-media-p1/c2c606c99c2f44acbc789992ade12154/a0876432687847278cd290b87a6d94d3.jpg?imwidth=1200",
  },
  {
    id: "serum",
    name: "Сыворотка",
    discount: "-50%",
    image:
      "https://hips.hearstapps.com/hmg-prod/images/best-anti-wrinkle-serums-69613eca3ccb3.jpg?crop=1xw:1xh;center,top&resize=1200:*",
  },
];

const PRODUCT_SLOT_CLASS = {
  perfume: styles.tilePerfume,
  cream: styles.tileCream,
  lipstick: styles.tileLipstick,
  serum: styles.tileSerum,
};

const HeroSlider = () => {
  const [sceneImages, setSceneImages] = useState(() => getHomeSlides());

  useEffect(() => {
    setSceneImages(getHomeSlides());

    const handleSliderUpdated = (event) => {
      const nextSlides = Array.isArray(event?.detail) ? event.detail : getHomeSlides();
      setSceneImages(nextSlides);
    };

    window.addEventListener("home-slider-updated", handleSliderUpdated);
    return () => {
      window.removeEventListener("home-slider-updated", handleSliderUpdated);
    };
  }, []);

  const safeBackgrounds = useMemo(
    () => (Array.isArray(sceneImages) && sceneImages.length ? sceneImages : getHomeSlides()),
    [sceneImages],
  );

  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 4200, disableOnInteraction: false }}
      loop
      speed={900}
      pagination={{ clickable: true }}
      className={styles.slider}
    >
      {PROMO_SLIDES.map((slide, index) => (
        <SwiperSlide key={slide.id}>
          <article className={styles.slide}>
            <div className={styles.softLight} />

            <div className={styles.content}>
              <span className={styles.marketTag}>MARKETPLACE STYLE</span>

              <h2 className={styles.title}>
                <span className={styles.accent}>{slide.accent}</span>
                <span>{slide.title}</span>
              </h2>

              <p className={styles.subtitle}>{slide.subtitle}</p>

              <div className={styles.badgesRow}>
                {slide.badges.map((badge) => (
                  <span key={`${slide.id}-${badge}`} className={styles.badge}>
                    {badge}
                  </span>
                ))}
              </div>

              <NavLink to="/shop" className={styles.ctaButton}>
                Купить сейчас
              </NavLink>
            </div>

            <div className={styles.visual}>
              <div
                className={styles.scenePhoto}
                style={{
                  backgroundImage: `url(${safeBackgrounds[index % safeBackgrounds.length]})`,
                }}
              />

              {PRODUCT_ITEMS.map((item) => (
                <div
                  key={`${slide.id}-${item.id}`}
                  className={`${styles.productTile} ${PRODUCT_SLOT_CLASS[item.id]}`}
                >
                  <span className={styles.discountTag}>{item.discount}</span>
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <p>{item.name}</p>
                </div>
              ))}
            </div>
          </article>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HeroSlider;
