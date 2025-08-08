import ProductCard from "./ProductCard";

export default function ProductList({ products, addToCart, search }) {
  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="product-grid">
      {filtered.length === 0 ? (
        <p>No products found.</p>
      ) : (
        filtered.map(prod => (
          <ProductCard key={prod.id} product={prod} addToCart={addToCart} />
        ))
      )}
    </div>
  );
}
