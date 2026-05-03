import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setStatus("loading");
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/randomproducts",
          { signal: controller.signal }
        );
        const data = await response.json();

        // The API returns data inside data.data.data
        const items = data?.data?.data || [];
        setProducts(items);
        setStatus("success");
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("Fetch aborted");
        } else {
          console.error(error);
          setStatus("error");
        }
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, []);

  if (status === "loading") {
    return <p className="message">Loading products...</p>;
  }

  if (status === "error") {
    return <p className="message">Something went wrong. Please try again.</p>;
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Product Listing</h1>
        <p>{products.length} products found</p>
      </header>

      <main className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-image-wrapper">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="product-image"
              />
              {product.discountPercentage >= 5 && (
                <span className="discount-badge">
                  -{Math.round(product.discountPercentage)}%
                </span>
              )}
            </div>

            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h2 className="product-title">{product.title}</h2>
              <p className="product-description">{product.description}</p>

              <div className="product-rating">
                <span className="stars">{"★".repeat(Math.round(product.rating))}{"☆".repeat(5 - Math.round(product.rating))}</span>
                <span className="rating-value">{product.rating}</span>
              </div>

              <div className="product-footer">
                <span className="product-price">${product.price}</span>
                <button className="add-to-cart-btn">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;