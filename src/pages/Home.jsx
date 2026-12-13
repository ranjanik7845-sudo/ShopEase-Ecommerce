
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import ProductCard from "../components/ProductCard";

function Home({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeaturedProducts() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("id", { ascending: true })
        .limit(4);

      if (!error && data) {
        setProducts(
          data.map((product) => ({
            ...product,
            image: product.image_url
          }))
        );
      }

      setLoading(false);
    }

    fetchFeaturedProducts();
  }, []);

  return (
    <main className="home-page">

      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            WELCOME TO SHOPEASE
          </span>

          <h1>
            Shopping Made
            <span> Beautiful & Easy.</span>
          </h1>

          <p>
            Discover amazing products, explore new collections,
            and enjoy a smarter shopping experience.
          </p>

          <Link to="/products" className="shop-button">
            Explore Products →
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="Beautiful shopping store"
            loading="lazy"
          />
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <span>🚚</span>
          <h3>Fast Delivery</h3>
          <p>Convenient shopping from anywhere.</p>
        </div>

        <div className="feature-card">
          <span>💗</span>
          <h3>Quality Products</h3>
          <p>Discover products selected with care.</p>
        </div>

        <div className="feature-card">
          <span>🔒</span>
          <h3>Secure Shopping</h3>
          <p>Enjoy a simple and secure experience.</p>
        </div>
      </section>

      <section className="featured-products">
        <div className="products-heading">
          <span>HANDPICKED FOR YOU</span>
          <h2>Featured Products</h2>
          <p>Explore some of our popular collections.</p>
        </div>

        {loading ? (
          <p className="no-products">Loading products...</p>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}

        <div className="featured-action">
          <Link to="/products" className="shop-button">
            View All Products →
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Home;
