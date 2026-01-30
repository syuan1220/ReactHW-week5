import { forwardRef } from "react";

const Toast = forwardRef(({ toastMsg, toastType, onClose }, ref) => {
  if (!toastMsg) return null;

  return (
    <div className="toast-container position-fixed bottom-0 end-0 p-3">
      <div
        ref={ref}
        className={`toast align-items-center text-bg-${toastType}`}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        <div className="d-flex">
          <div className="toast-body">{toastMsg}</div>
          <button
            type="button"
            className="btn-close btn-close-white me-2 m-auto"
            aria-label="Close"
            onClick={onClose}
          />
        </div>
      </div>
    </div>
  );
});

export default Toast;
