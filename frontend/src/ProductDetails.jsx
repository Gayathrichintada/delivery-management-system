import { useLocation, useNavigate } from "react-router-dom";

function ProductDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Product not found</h2>
        <button onClick={() => navigate("/")}>Back</button>
      </div>
    );
  }

  const product = state.product;

  return (
    <div style={{ padding: "30px" }}>
      <button onClick={() => navigate("/")}>
        ← Back
      </button>

      <div style={{ marginTop: "20px" }}>
        <img
          src={product.thumbnail}
          alt={product.title}
          width="250"
        />

        <h2>{product.title}</h2>

        <h3>₹{product.price}</h3>

        <p>
          <b>Category:</b> {product.category}
        </p>

        <p>
          <b>Rating:</b> ⭐ {product.rating}
        </p>

        <p>{product.description}</p>
      </div>
    </div>
  );
}

export default ProductDetails;