import { useState } from "react";
import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import { useAppSelector } from "../../../Redux Toolkit/Store";
import ChatBot from "../ChatBot/ChatBot";
import DealSlider from "./Deals/Deals";
import ElectronicCategory from "./Electronic Category/ElectronicCategory";
import HomeCategory from "./HomeCategory/HomeCategory";
import TopBrand from "./TopBrands/Grid";

const departments = [
  { name: "Women", path: "/products/women_indian_and_fusion_wear", image: "women.jpg", position: "center 25%" },
  { name: "Men", path: "/products/men_topwear", image: "men.jpg", position: "center 23%" },
  { name: "Home & furniture", path: "/products/home_furniture", image: "home.jpg", position: "center 54%" },
  { name: "Electronics", path: "/products/electronics", image: "electronics.webp", position: "center" },
];

export default function Home() {
  const [showChat, setShowChat] = useState(false);
  const { homePageData } = useAppSelector((store) => store.homePage);

  return (
    <main className="mn-home mn-container">
      <section className="mn-hero" aria-labelledby="marketnest-heading">
        <div className="mn-hero-copy">
          <h1 id="marketnest-heading">Find your next favorite.</h1>
          <p>Discover fashion, home essentials, and tech from independent sellers in one marketplace.</p>
          <div className="mn-actions">
            <a className="mn-button mn-button-primary" href="#departments">
              Explore departments <ArrowForwardIcon fontSize="small" />
            </a>
            <Link className="mn-button mn-button-outline" to="/search-products">Search products</Link>
          </div>
        </div>
        <img
          className="mn-hero-image"
          src="/marketnest/hero.jpg"
          alt="A sunlit dining table with a patterned runner and ceramic tableware"
          fetchPriority="high"
        />
      </section>

      <section id="departments" className="mn-section" aria-labelledby="departments-heading">
        <div className="mn-section-heading">
          <h2 id="departments-heading">Shop by department</h2>
        </div>
        <div className="mn-departments">
          {departments.map((department) => (
            <Link key={department.name} className="mn-department" to={department.path}>
              <img
                src={"/marketnest/" + department.image}
                style={{ objectPosition: department.position }}
                alt=""
                loading="lazy"
              />
              <span>{department.name}<ArrowForwardIcon fontSize="small" /></span>
            </Link>
          ))}
        </div>
      </section>

      {!!homePageData?.electricCategories?.length && (
        <section className="mn-section" aria-label="Shop electronics"><ElectronicCategory /></section>
      )}
      {(homePageData?.grid?.length ?? 0) >= 6 && (
        <section className="mn-section" aria-labelledby="collections-heading">
          <h2 id="collections-heading">Occasionwear</h2>
          <TopBrand />
        </section>
      )}
      {!!homePageData?.deals?.length && (
        <section className="mn-section" aria-labelledby="deals-heading">
          <h2 id="deals-heading">Today's deals</h2>
          <DealSlider />
        </section>
      )}
      {!!homePageData?.shopByCategories?.length && (
        <section className="mn-section" aria-labelledby="categories-heading">
          <h2 id="categories-heading">Explore more categories</h2>
          <HomeCategory />
        </section>
      )}

      <section className="mn-seller">
        <div>
          <h2>Sell on MarketNest</h2>
          <p>Open your own storefront and reach shoppers across the marketplace.</p>
        </div>
        <Link className="mn-button mn-button-primary" to="/become-seller">
          Become a seller <ArrowForwardIcon fontSize="small" />
        </Link>
      </section>

      <div className="mn-chat">
        {showChat ? (
          <ChatBot handleClose={() => setShowChat(false)} />
        ) : (
          <button type="button" className="mn-button mn-button-primary" onClick={() => setShowChat(true)} aria-label="Open shopping assistant">
            <ChatBubbleOutlineIcon fontSize="small" />
          </button>
        )}
      </div>
    </main>
  );
}
