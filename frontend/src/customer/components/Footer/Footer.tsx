import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mn-footer">
      <div className="mn-container mn-footer-inner">
        <div>
          <Link className="mn-brand" to="/">MarketNest</Link>
          <p>&copy; {new Date().getFullYear()} MarketNest</p>
        </div>
        <nav aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/search-products">Search</Link>
          <Link to="/become-seller">Become a seller</Link>
        </nav>
      </div>
    </footer>
  );
}
