
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) {
        setError(error.message);
      } else if (data) {
        setProduct({
          ...data,
          image: data.image_url
        });
      }

      setLoading(false);
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p className="no-products">Loading product...</p>;
  }

  if (error) {
    return <p className="no-products">Error: {error}</p>;
  }

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product Not Found</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <main className="product-details">
      <div className="details-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="details-content">
        <span className="product-category">
          {product.category}
        </span>

        <h1>{product.name}</h1>

        <h2>
          ₹{Number(product.price).toLocaleString("en-IN")}
        </h2>

        <p>{product.description}</p>

        <button onClick={() => onAddToCart(product)}>
          Add to Cart
        </button>

        <Link to="/products" className="back-link">
          ← Back to Products
        </Link>
      </div>
    </main>
  );
}

export default ProductDetails;
