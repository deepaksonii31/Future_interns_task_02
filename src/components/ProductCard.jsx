export default function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <p className="description">{product.description}</p>
      <p className="price">₹{product.price}</p>
      <button className="btn" onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
