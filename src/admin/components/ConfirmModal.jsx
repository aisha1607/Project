import { useTranslation } from "react-i18next";

const ConfirmModal = ({
  open,
  title,
  description,
  confirmText,
  cancelText,
  confirmTone = "danger",
  onConfirm,
  onClose,
}) => {
  const { t } = useTranslation();

  if (!open) {
    return null;
  }

  return (
    <div className="admin-modal-backdrop" onClick={onClose}>
      <div
        className="admin-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="admin-modal-actions">
          <button type="button" className="admin-button-ghost" onClick={onClose}>
            {cancelText || t("common.cancel")}
          </button>
          <button
            type="button"
            className={confirmTone === "danger" ? "admin-button-danger" : "admin-button"}
            onClick={onConfirm}
          >
            {confirmText || t("common.confirm")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
