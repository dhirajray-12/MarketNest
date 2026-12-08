import { useState } from "react";
import { Link } from "react-router-dom";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import { mainCategory } from "../../../data/category/mainCategory";
import CategorySheet from "./CategorySheet";

interface DrawerListProps {
  onClose: () => void;
}

export default function DrawerList({ onClose }: DrawerListProps) {
  const [expanded, setExpanded] = useState("");

  return (
    <nav className="mn-mobile-nav" aria-label="Departments">
      <div className="mn-mobile-nav-heading">
        <Link className="mn-brand" to="/" onClick={onClose}>MarketNest</Link>
        <button type="button" onClick={onClose} className="mn-icon-button" aria-label="Close departments menu">
          <CloseIcon />
        </button>
      </div>
      {mainCategory.map((item) => {
        const open = expanded === item.categoryId;
        return (
          <div key={item.categoryId} className="mn-mobile-nav-group">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setExpanded(open ? "" : item.categoryId)}
            >
              {item.name}<ChevronRightIcon fontSize="small" />
            </button>
            {open && <CategorySheet selectedCategory={item.categoryId} onNavigate={onClose} />}
          </div>
        );
      })}
    </nav>
  );
}
