import { Link } from 'react-router-dom';

export default function Navbar({ cartCount }) {
  return (
    <nav>
      <div className="logo">
        <Link to="/">QuickStore</Link>
      </div>
      <div>
        <Link to="/">Home</Link>
        <Link to="/products">Shop</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
      </div>
    </nav>
  );
}
