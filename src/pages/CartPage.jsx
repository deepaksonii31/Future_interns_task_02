import Cart from "../components/Cart";

export default function CartPage({ cart, removeFromCart }) {
  return (
    <div className="container">
      <Cart cart={cart} removeFromCart={removeFromCart} />
      <button
        className="checkout-btn"
        disabled={cart.length === 0}
        onClick={() => alert("Checkout simulation: Order placed!")}
      >
        Continue to Checkout
      </button>
    </div>
  );
}
