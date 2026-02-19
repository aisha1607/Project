import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import scss from "./Profile.module.scss";
import { useAuth } from "../../context/AuthProvider";

const Profile = () => {
  const { t } = useTranslation();
  const { currentUser, user, logout } = useAuth();
  const navigate = useNavigate();

  const activeUser = currentUser || user;

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const userInitial = activeUser?.displayName
    ? activeUser.displayName.charAt(0).toUpperCase()
    : activeUser?.email
      ? activeUser.email.charAt(0).toUpperCase()
      : "?";

  return (
    <div className={scss.profile_container}>
      <div className={scss.profile_card}>
        <button className={scss.close_btn} onClick={() => navigate("/")}>
          &times;
        </button>

        <div className={scss.profile_content}>
          <div className={scss.avatar}>{userInitial}</div>

          <h1 className={scss.title}>{t("profile.title")}</h1>

          <div className={scss.info_section}>
            <div className={scss.info_item}>
              <p className={scss.label}>{t("profile.name")}</p>
              <p className={scss.value}>{activeUser?.displayName || t("profile.notSet")}</p>
            </div>

            <div className={scss.info_item}>
              <p className={scss.label}>{t("profile.email")}</p>
              <p className={scss.value}>{activeUser?.email || t("common.notAvailable")}</p>
            </div>

            <div className={scss.info_item}>
              <p className={scss.label}>{t("profile.userId")}</p>
              <p className={scss.value}>{activeUser?.uid || t("common.notAvailable")}</p>
            </div>

          </div>

          <div className={scss.actions}>
            <NavLink className={scss.logout_btn} to="/admin">
              {t("profile.openAdmin")}
            </NavLink>

            <button onClick={handleLogout} className={scss.logout_btn}>
              {t("profile.logout")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
