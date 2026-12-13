
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import ProductCard from "../components/ProductCard";

function Products({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      setError(error.message);
    } else {
      setProducts(
        (data || []).map((product) => ({
          ...product,
          image: product.image_url
        }))
      );
    }

    setLoading(false);
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="products-page">

      <div className="products-heading">
        <span>OUR COLLECTION</span>
        <h1>Explore Our Products</h1>
        <p>Find your favourite products at amazing prices.</p>
      </div>

      <div className="product-controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Home">Home</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      {loading ? (
        <p className="no-products">Loading products...</p>
      ) : error ? (
        <p className="no-products">Error: {error}</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))
          ) : (
            <p className="no-products">
              No products found. Try another search!
            </p>
          )}
        </div>
      )}

    </main>
  );
}

export default Products;
