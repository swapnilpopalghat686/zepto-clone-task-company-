import { useEffect, useState } from "react";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import CartSidebar from "../components/CartSidebar";
import CategoryTabs from "../components/CategoryTabs";
import { getProducts, getCategories } from "../services/api";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCat, setActiveCat] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    getProducts().then(setProducts);
    getCategories().then(setCategories);
  }, []);

  const filteredProducts = activeCat
    ? products.filter((p) => p.category === activeCat)
    : products;

  return (
    <>
      <Header openCart={() => setCartOpen(true)} />
      <CartSidebar show={cartOpen} close={() => setCartOpen(false)} />

      <div className="container mt-3">
        <CategoryTabs
          categories={categories}
          setCategory={setActiveCat}
        />

        <div className="row g-3">
          {filteredProducts.map((p) => (
            <div className="col-6 col-md-3" key={p.id}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
