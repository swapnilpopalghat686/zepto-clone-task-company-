import { useState } from "react";
import { useCart } from "../context/CartContext";
import Toast from "./Toast";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 2000);
  };

  return (
    <>
      <div className="card product-card h-100 shadow-sm">
        <img
          src={product.image}
          className="card-img-top p-3"
          height="180"
          alt={product.title}
        />
        <div className="card-body d-flex flex-column">
          <h6 className="card-title small">{product.title}</h6>
          <p className="fw-bold mb-2">₹ {product.price}</p>

          <button
            className="btn btn-warning mt-auto"
            onClick={handleAdd}
          >
            ADD
          </button>
        </div>
      </div>

      <Toast
        show={showToast}
        message="Added successfully to your cart"
      />
    </>
  );
}
