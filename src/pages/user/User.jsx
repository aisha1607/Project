import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import scss from "./User.module.scss";
import { useAuth } from "../../context/AuthProvider";

const User = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const { signInWithGoogle, register, login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const initialIsLoginMode = location.state?.authMode !== "register";
  const redirectTo = location.state?.redirectTo;
  const visible = typeof isOpen === "boolean" ? isOpen : true;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoginMode, setIsLoginMode] = useState(initialIsLoginMode);
  const [errorKey, setErrorKey] = useState("");

  useEffect(() => {
    setIsLoginMode(initialIsLoginMode);
    setErrorKey("");
  }, [initialIsLoginMode, visible]);

  if (!visible) {
    return null;
  }

  const handleClose = () => {
    if (typeof onClose === "function") {
      onClose();
      return;
    }

    navigate("/");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorKey("");

    try {
      if (isLoginMode) {
        await login(email, password);
      } else {
        await register(email, password);
      }

      if (typeof onClose === "function") {
        onClose();
      }

      navigate(redirectTo || "/");
    } catch {
      setErrorKey("auth.invalidCredentials");
    }
  };

  const handleGoogleAuth = async () => {
    setErrorKey("");

    try {
      await signInWithGoogle();

      if (typeof onClose === "function") {
        onClose();
      }

      navigate(redirectTo || "/");
    } catch {
      setErrorKey("auth.invalidCredentials");
    }
  };

  return (
    <div className={scss.overlay}>
      <div className={scss.modal}>
        <button className={scss.close_btn} onClick={handleClose}>
          &times;
        </button>

        <div className={scss.auth_wrapper}>
          <h2>{isLoginMode ? t("auth.loginTitle") : t("auth.registerTitle")}</h2>
          <p className={scss.subtitle}>
            {isLoginMode ? t("auth.loginSubtitle") : t("auth.registerSubtitle")}
          </p>

          {errorKey ? <div className={scss.error_msg}>{t(errorKey)}</div> : null}

          <form onSubmit={handleSubmit} className={scss.form}>
            <div className={scss.input_group}>
              <label>{t("auth.email")}</label>
              <input
                type="email"
                placeholder="example@mail.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className={scss.input_group}>
              <label>{t("auth.password")}</label>
              <input
                type="password"
                placeholder="********"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            <button type="submit" className={scss.submit_btn}>
              {isLoginMode ? t("auth.submitLogin") : t("auth.submitRegister")}
            </button>
          </form>

          <div className={scss.divider}>
            <span>{t("auth.or")}</span>
          </div>

          <button onClick={handleGoogleAuth} className={scss.google_btn}>
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/layout/google.svg"
              alt="Google"
            />
            {t("auth.googleSignIn")}
          </button>

          <p className={scss.switch_mode}>
            {isLoginMode ? t("auth.noAccount") : t("auth.hasAccount")}
            <span onClick={() => setIsLoginMode((current) => !current)}>
              {isLoginMode ? t("auth.switchToRegister") : t("auth.switchToLogin")}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default User;
