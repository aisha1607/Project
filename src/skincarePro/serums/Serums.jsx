import React from "react";
import { useTranslation } from "react-i18next";

const Serums = () => {
  const { t } = useTranslation();
  return <div>{t("productCategories.serums")}</div>;
};

export default Serums;
