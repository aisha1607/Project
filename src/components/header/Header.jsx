import React, { useEffect, useMemo, useState } from "react";
import scss from "./Header.module.scss";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteIcon from "@mui/icons-material/Favorite";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { styled } from "@mui/material/styles";
import Badge from "@mui/material/Badge";
import userIcon from "../../assets/circle-user (1).svg";

import { useProduct } from "../../context/productContext";
import ThemeToggle from "../../pages/ThemeToggle/ThemeToggle";

const StyledBadge = styled(Badge)(() => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: "2px solid rgba(255, 248, 242, 0.95)",
    padding: "0 4px",
    backgroundColor: "#b5665b",
    color: "#fffaf7",
  },
}));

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

const Header = () => {
  const { t, i18n } = useTranslation();
  const { cartCount = 0, favoriteIds = [] } = useProduct();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const currentLanguage = normalizeLanguage(i18n.resolvedLanguage || i18n.language);

  const navigationLinks = useMemo(
    () => [
      { to: "/", label: t("header.home") },
      { to: "/about", label: t("header.about") },
      { to: "/shop", label: t("header.shop") },
      { to: "/contact", label: t("header.contact") },
    ],
    [t],
  );

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  const handleUserClick = () => {
    setIsMenuOpen(false);
    navigate("/user", {
      state: {
        authMode: "login",
      },
    });
  };

  const handleLanguageChange = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={scss.header_nav}>
      <div className={scss.container}>
        <div className={scss.lav}>
          <NavLink to="/">
            <h1>LavSkin</h1>
            <span>{t("header.subtitle")}</span>
          </NavLink>
        </div>

        <nav className={scss.header_text}>
          {navigationLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? scss.active : "")}
            >
              <h3>{link.label}</h3>
            </NavLink>
          ))}
        </nav>

        <div className={scss.user_actions}>
          <select
            className={scss.language_select}
            value={currentLanguage}
            onChange={handleLanguageChange}
            aria-label={t("common.language")}
            title={t("common.language")}
          >
            <option value="ru">{t("language.ru")}</option>
            <option value="en">{t("language.en")}</option>
            <option value="ky">{t("language.ky")}</option>
          </select>

          <NavLink to="/korzina" title={t("cart.title")} aria-label={t("cart.title")}>
            <StyledBadge badgeContent={cartCount}>
              <ShoppingCartIcon sx={{ fontSize: 28 }} />
            </StyledBadge>
          </NavLink>

          <NavLink to="/favorites" title={t("favorites.title")} aria-label={t("favorites.title")}>
            <StyledBadge badgeContent={favoriteIds.length}>
              <FavoriteIcon sx={{ fontSize: 26 }} />
            </StyledBadge>
          </NavLink>

          <button
            type="button"
            className={scss.profile_trigger}
            onClick={handleUserClick}
            aria-label={t("header.profileAlt")}
            title={t("header.profileAlt")}
          >
            <img src={userIcon} alt={t("header.profileAlt")} />
          </button>

          <div className={scss.theme_toggle_wrapper}>
            <ThemeToggle />
          </div>
        </div>

        <div className={scss.mobile_controls}>
          <button
            type="button"
            className={scss.menu_toggle}
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label={isMenuOpen ? t("header.closeMenu") : t("header.openMenu")}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-header-menu"
            title={isMenuOpen ? t("header.closeMenu") : t("header.openMenu")}
          >
            {isMenuOpen ? <CloseRoundedIcon sx={{ fontSize: 24 }} /> : <MenuRoundedIcon sx={{ fontSize: 24 }} />}
          </button>
        </div>

        <button
          type="button"
          className={scss.mobile_profile_trigger}
          onClick={handleUserClick}
          aria-label={t("header.profileAlt")}
          title={t("header.profileAlt")}
        >
          <img src={userIcon} alt={t("header.profileAlt")} />
        </button>
      </div>

      <button
        type="button"
        className={`${scss.mobile_backdrop} ${isMenuOpen ? scss.mobile_backdrop_visible : ""}`}
        onClick={closeMenu}
        aria-hidden={!isMenuOpen}
        tabIndex={isMenuOpen ? 0 : -1}
      />

      <aside
        id="mobile-header-menu"
        className={`${scss.mobile_panel} ${isMenuOpen ? scss.mobile_panel_open : ""}`}
        aria-hidden={!isMenuOpen}
      >
        <div className={scss.mobile_panel_header}>
          <p className={scss.mobile_title}>{t("header.menu")}</p>
          <button
            type="button"
            className={scss.mobile_close}
            onClick={closeMenu}
            aria-label={t("header.closeMenu")}
            title={t("header.closeMenu")}
          >
            <CloseRoundedIcon sx={{ fontSize: 22 }} />
          </button>
        </div>

        <div className={scss.mobile_shortcuts}>
          <NavLink
            to="/korzina"
            className={scss.mobile_shortcut}
            onClick={closeMenu}
            title={t("cart.title")}
            aria-label={t("cart.title")}
          >
            <StyledBadge badgeContent={cartCount}>
              <ShoppingCartIcon sx={{ fontSize: 25 }} />
            </StyledBadge>
            <span>{t("cart.title")}</span>
          </NavLink>

          <NavLink
            to="/favorites"
            className={scss.mobile_shortcut}
            onClick={closeMenu}
            title={t("favorites.title")}
            aria-label={t("favorites.title")}
          >
            <StyledBadge badgeContent={favoriteIds.length}>
              <FavoriteIcon sx={{ fontSize: 24 }} />
            </StyledBadge>
            <span>{t("favorites.title")}</span>
          </NavLink>

          <button
            type="button"
            className={`${scss.mobile_shortcut} ${scss.mobile_profile}`}
            onClick={handleUserClick}
            title={t("header.profileAlt")}
            aria-label={t("header.profileAlt")}
          >
            <img src={userIcon} alt={t("header.profileAlt")} />
            <span>{t("header.profileAlt")}</span>
          </button>
        </div>

        <div className={scss.mobile_settings}>
          <div className={scss.mobile_setting_row}>
            <span>{t("common.language")}</span>
            <select
              className={scss.language_select_mobile}
              value={currentLanguage}
              onChange={handleLanguageChange}
              aria-label={t("common.language")}
              title={t("common.language")}
            >
              <option value="ru">{t("language.ru")}</option>
              <option value="en">{t("language.en")}</option>
              <option value="ky">{t("language.ky")}</option>
            </select>
          </div>

          <div className={scss.mobile_setting_row}>
            <span>{t("adminLayout.toggleTheme")}</span>
            <div className={scss.theme_toggle_wrapper}>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </aside>
    </header>
  );
};

export default Header;
