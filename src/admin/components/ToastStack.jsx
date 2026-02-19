const ToastStack = ({ toasts, onClose }) => {
  if (!toasts.length) {
    return null;
  }

  return (
    <div className="admin-toast-stack" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <button
          key={toast.id}
          className={`admin-toast ${toast.type || "success"}`}
          type="button"
          onClick={() => onClose(toast.id)}
        >
          {toast.message}
        </button>
      ))}
    </div>
  );
};

export default ToastStack;
