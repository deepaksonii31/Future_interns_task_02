import { useState } from "react";
import ProductList from "../components/ProductList";
import products from "../data/products";

export default function Products({ addToCart }) {
  const [search, setSearch] = useState("");

  return (
    <div className="container">
      <h1>Products</h1>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <ProductList products={products} addToCart={addToCart} search={search} />
    </div>
  );
}
