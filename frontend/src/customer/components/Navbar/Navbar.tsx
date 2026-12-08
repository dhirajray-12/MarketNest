import { useState } from "react";
import { Badge, Drawer } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import MenuIcon from "@mui/icons-material/Menu";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import { Link } from "react-router-dom";
import { useAppSelector } from "../../../Redux Toolkit/Store";
import { mainCategory } from "../../../data/category/mainCategory";
import CategorySheet from "./CategorySheet";
import DrawerList from "./DrawerList";

export default function Navbar() {
  const [category, setCategory] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { cart, sellers, user } = useAppSelector((store) => store);

  return (
    <header className="mn-header" onMouseLeave={() => setCategory("")}>
      <div className="mn-container mn-header-inner">
        <div className="mn-header-brand">
          <button
            type="button"
            className="mn-icon-button mn-menu"
            aria-label="Open departments menu"
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </button>
          <Link to="/" className="mn-brand" onMouseEnter={() => setCategory("")}>
            <span className="mn-brand-mark"><StorefrontOutlinedIcon fontSize="small" /></span>
            MarketNest
          </Link>
        </div>

        <nav className="mn-primary-nav" aria-label="Departments" onKeyDown={(event) => {
          if (event.key === "Escape") setCategory("");
        }}>
          {mainCategory.map((item) => (
            <Link
              key={item.categoryId}
              to={"/products/" + item.categoryId}
              onMouseEnter={() => setCategory(item.categoryId)}
              onClick={() => setCategory("")}
            >
              {item.name}
            </Link>
          ))}
          {category && (
            <div className="mn-category-popover">
              <CategorySheet selectedCategory={category} onNavigate={() => setCategory("")} />
            </div>
          )}
        </nav>

        <nav className="mn-header-actions" aria-label="Shopping shortcuts" onMouseEnter={() => setCategory("")}>
          <Link className="mn-icon-button" to="/search-products" aria-label="Search products"><SearchIcon /></Link>
          <Link className="mn-icon-button" to={user.user ? "/account/orders" : "/login"} aria-label={user.user ? "My account" : "Sign in"}><PersonOutlineIcon /></Link>
          <Link className="mn-icon-button mn-wishlist" to="/wishlist" aria-label="Wishlist"><FavoriteBorderIcon /></Link>
          <Link className="mn-icon-button" to="/cart" aria-label="Shopping bag">
            <Badge color="primary" badgeContent={cart.cart?.cartItems.length}><ShoppingBagOutlinedIcon /></Badge>
          </Link>
          <Link className="mn-button mn-button-outline mn-seller-cta" to={sellers.profile?.id ? "/seller" : "/become-seller"}>
            {sellers.profile?.id ? "Seller dashboard" : "Sell with us"}
          </Link>
        </nav>
      </div>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <DrawerList onClose={() => setDrawerOpen(false)} />
      </Drawer>
    </header>
  );
}
