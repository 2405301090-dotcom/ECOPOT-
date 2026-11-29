import React from 'react';

export default function ToastContainer({ toasts, onOpenCart }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" id="toastContainer">
      {toasts.map(toast => (
        <div key={toast.id} className="toast show">
          <span dangerouslySetInnerHTML={{ __html: toast.message }}></span>
          {toast.withCartLink && (
            <span 
              className="toast-link" 
              role="button" 
              tabIndex={0}
              onClick={onOpenCart}
            >
              View Cart
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

