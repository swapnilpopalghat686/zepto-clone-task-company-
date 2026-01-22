import { useCart } from "../context/CartContext";

export default function Header({ openCart }) {
  const { cart } = useCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="navbar bg-warning px-3 sticky-top">
      <span className="navbar-brand fw-bold">Zepto</span>

      <button
        className="btn btn-dark position-relative"
        onClick={openCart}
      >
        <i className="bi bi-bag me-2"></i>
        Cart

        {count > 0 && (
          <span className="cart-badge">
            {count}
          </span>
        )}
      </button>
    </nav>
  );
}
