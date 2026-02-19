import React from "react";
import { useTranslation } from "react-i18next";

const Blush = () => {
  const { t } = useTranslation();
  return <div>{t("productCategories.blush")}</div>;
};

export default Blush;
