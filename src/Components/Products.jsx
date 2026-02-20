import React, { useEffect, useState } from "react";

function Products({ search, cart, setCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const res = await fetch("https://dummyjson.com/products");
      if (!res.ok) throw new Error("Failed to fetch products");

      const data = await res.json();
      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">Our Products</h2>

      {loading && <h5 className="text-center">Loading...</h5>}
      {error && <h5 className="text-danger text-center">{error}</h5>}

      <div className="row">
        {products
          .filter((product) =>
            product.title.toLowerCase().includes(search?.toLowerCase() || ""),
          )
          .map((product) => (
            <div
              key={product.id}
              className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4"
            >
              <div className="card h-100 shadow border-0 position-relative">
                <span className="badge bg-danger position-absolute m-2">
                  {Math.round(product.discountPercentage)}% OFF
                </span>

                <img
                  src={product.thumbnail}
                  className="card-img-top p-3"
                  alt={product.title}
                  style={{ height: "200px", objectFit: "contain" }}
                />

                <div className="card-body text-center">
                  <h6 className="fw-bold text-truncate">{product.title}</h6>

                  <p className="text-warning mb-1">⭐ {product.rating}</p>

                  <p className="mb-2">
                    <span className="text-success fw-bold fs-5">
                      ₹ {product.price}
                    </span>
                  </p>

                  <button
                    className="btn btn-dark w-100"
                    onClick={() => setCart([...cart, product])}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Products;
