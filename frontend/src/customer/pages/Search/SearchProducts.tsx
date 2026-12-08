import { FormEvent, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import { searchProduct } from "../../../Redux Toolkit/Customer/ProductSlice";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import ProductCard from "../Products/ProductCard/ProductCard";
import { useEffect } from "react";

export default function SearchProducts() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const [draft, setDraft] = useState(query);
  const dispatch = useAppDispatch();
  const { searchProduct: results, loading, error } = useAppSelector((store) => store.products);

  useEffect(() => {
    setDraft(query);
    if (query) dispatch(searchProduct(query));
  }, [dispatch, query]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = draft.trim();
    if (next && next === query) {
      dispatch(searchProduct(next));
    } else {
      setParams(next ? { q: next } : {});
    }
  }

  return (
    <main className="mn-container mn-search">
      <h1>Search products</h1>
      <form className="mn-search-form" role="search" onSubmit={handleSearch}>
        <label className="mn-search-field">
          <SearchIcon fontSize="small" aria-hidden="true" />
          <input
            type="search"
            aria-label="Product name"
            placeholder="Try a product name"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
        </label>
        <button type="submit" className="mn-button mn-button-primary">Search</button>
      </form>

      {query && (
        <section aria-label="Search results" aria-busy={loading}>
          {loading ? (
            <p role="status" className="mn-empty">Searching for “{query}”…</p>
          ) : error ? (
            <p role="alert" className="mn-empty">Search is temporarily unavailable. Try again.</p>
          ) : results.length === 0 ? (
            <p role="status" className="mn-empty">No products found for “{query}”.</p>
          ) : (
            <div className="mn-search-results">
              {results.map((item) => <ProductCard key={item.id} item={item} />)}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
