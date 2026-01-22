export default function BillModal({ show, cart, total, onConfirm, onClose }) {
  if (!show) return null;

  return (
    <div className="bill-backdrop">
      <div className="bill-modal">
        <h5 className="fw-bold mb-3">Order Summary</h5>

        {cart.map((item) => (
          <div
            key={item.id}
            className="d-flex justify-content-between small mb-2"
          >
            <span>
              {item.title} × {item.qty}
            </span>
            <span>₹ {(item.price * item.qty).toFixed(2)}</span>
          </div>
        ))}

        <hr />

        <div className="d-flex justify-content-between fw-bold mb-3">
          <span>Total</span>
          <span>₹ {total.toFixed(2)}</span>
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-secondary w-50" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-success w-50" onClick={onConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
