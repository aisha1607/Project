export const HOME_SLIDER_STORAGE_KEY = "home-slider-images";

export const DEFAULT_HOME_SLIDES = [
  "https://i.pinimg.com/1200x/c4/be/f2/c4bef2b455dd30f51a25380eaebbbeaf.jpg",
  "https://hips.hearstapps.com/hmg-prod/images/best-anti-wrinkle-serums-69613eca3ccb3.jpg?crop=1xw:1xh;center,top&resize=1200:*",
  "https://i.pinimg.com/1200x/a6/84/78/a68478a312a64570f180e04f3b1dec09.jpg",
];

const normalizeHomeSlides = (value) => {
  const list = Array.isArray(value) ? value : [];

  return DEFAULT_HOME_SLIDES.map((fallback, index) => {
    const candidate = String(list[index] || "").trim();
    return candidate || fallback;
  });
};

export const getHomeSlides = () => {
  if (typeof window === "undefined") {
    return [...DEFAULT_HOME_SLIDES];
  }

  try {
    const rawValue = window.localStorage.getItem(HOME_SLIDER_STORAGE_KEY);
    if (!rawValue) {
      return [...DEFAULT_HOME_SLIDES];
    }

    const parsed = JSON.parse(rawValue);
    return normalizeHomeSlides(parsed);
  } catch {
    return [...DEFAULT_HOME_SLIDES];
  }
};

export const saveHomeSlides = (slides) => {
  const normalized = normalizeHomeSlides(slides);

  if (typeof window === "undefined") {
    return normalized;
  }

  window.localStorage.setItem(HOME_SLIDER_STORAGE_KEY, JSON.stringify(normalized));
  window.dispatchEvent(
    new CustomEvent("home-slider-updated", {
      detail: normalized,
    }),
  );

  return normalized;
};
