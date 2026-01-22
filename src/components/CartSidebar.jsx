import { useState } from "react";
import { useCart } from "../context/CartContext";
import BillModal from "./BillModal";
import Toast from "./Toast";

export default function CartSidebar({ show, close }) {
  const { cart, updateQty, removeItem, clearCart } = useCart();
  const [showBill, setShowBill] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const confirmOrder = () => {
    setShowBill(false);
    close();
    clearCart();
    setShowToast(true);

    setTimeout(() => {
      window.location.reload();
    }, 2000);
  };

  return (
    <>
      <div className={`cart-backdrop ${show ? "show" : ""}`} onClick={close} />

      <div className={`cart-sidebar ${show ? "open" : ""}`}>
        <div className="cart-header">
          <h5 className="fw-bold mb-0">My Cart</h5>
          <button className="btn-close" onClick={close}></button>
        </div>

        <div className="cart-body">
          {cart.length === 0 && (
            <p className="text-center text-muted mt-5">
              🛒 Your cart is empty
            </p>
          )}

          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />

              <div className="cart-item-info">
                <p className="cart-title">{item.title}</p>
                <p className="fw-bold">₹ {item.price}</p>

                <div className="qty-controls">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>
                    +
                  </button>
                </div>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeItem(item.id)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="d-flex justify-content-between mb-2">
              <span>Total</span>
              <strong>₹ {total.toFixed(2)}</strong>
            </div>

            <button
              className="btn btn-warning w-100 fw-bold"
              onClick={() => setShowBill(true)}
            >
              Checkout
            </button>
          </div>
        )}
      </div>

      {/* Bill Modal */}
      <BillModal
        show={showBill}
        cart={cart}
        total={total}
        onConfirm={confirmOrder}
        onClose={() => setShowBill(false)}
      />

      {/* Success Toast */}
      <Toast
        show={showToast}
        message="Bill generated successfully"
      />
    </>
  );
}

