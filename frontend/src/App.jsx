import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Polyline } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

// 🔥 Fix marker issue
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
})

function App() {

  const [products, setProducts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [category, setCategory] = useState("all")
  const [search, setSearch] = useState("");
const [sort, setSort] = useState("");

  const [cart, setCart] = useState([])
  const [total, setTotal] = useState(0)

  const [route, setRoute] = useState([])
  const [deliveryAddress, setDeliveryAddress] = useState("")
  const [eta, setEta] = useState(null)
  const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));
const navigate = useNavigate();

  // ✅ FETCH PRODUCTS
  useEffect(() => {
    axios.get("https://dummyjson.com/products")
      .then(res => {
        setProducts(res.data.products)
        setFiltered(res.data.products)
      })
  }, [])

  // ✅ FILTER FIXED
  useEffect(() => {
  let result = [...products];

  // Category Filter
  if (category === "beauty") {
    result = result.filter(
      (p) =>
        p.category?.includes("beauty") ||
        p.category?.includes("fragrance")
    );
  } else if (category === "groceries") {
    result = result.filter((p) =>
      p.category?.includes("groceries")
    );
  } else if (category === "dresses") {
    result = result.filter(
      (p) =>
        p.category?.includes("womens") ||
        p.category?.includes("mens")
    );
  }

  // Search
  if (search) {
    result = result.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Sorting
  if (sort === "low") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    result.sort((a, b) => b.price - a.price);
  }

  setFiltered(result);
}, [category, search, sort, products]);

  // 🛒 ADD TO CART
  const addToCart = (item) => {
    setCart(prev => [...prev, item])
    setTotal(prev => prev + item.price)
  }

  // 📍 GET LOCATION
  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude
      const lon = pos.coords.longitude

      const res = await axios.get(
        `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}&format=json&apiKey=254b5e492b6c4381aedd80d57c83c207`
      )

      setDeliveryAddress(res.data.results[0].formatted)
    })
  }

  // 🚚 PLACE ORDER
  const placeOrder = async () => {
    if (!token) {
  alert("Please login first.");
  return;
}

    if (cart.length === 0) {
      alert("Cart empty")
      return
    }

    if (!deliveryAddress) {
      alert("Enter address")
      return
    }

    const res = await axios.post(
  "http://localhost:5000/api/orders/create",
  {
    customerName: user?.name || "Customer",
    pickupAddress: "Gudivada",
    deliveryAddress,
    items: cart
  },
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

    if (res.data.routeCoordinates) {
      setRoute(res.data.routeCoordinates)
    }

    setEta(res.data.eta)
  }

  return (
    <div style={{ background: "#f5f3ff", minHeight: "100vh" }}>

      {/* HEADER */}
      <div style={{
        background: "linear-gradient(90deg, #87CEFA, #87CEFA)",
        color: "white",
        padding: "15px 25px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2 style={{ margin: 0 }}>Smart Delivery</h2>

      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
  <a
    href="/admin"
    style={{
      color: "white",
      textDecoration: "none",
      background: "#4682B4",
      padding: "8px 14px",
      borderRadius: "6px",
    }}
  >
    Admin
  </a>

  {!user ? (
    <>
      <a
        href="/login"
        style={{
          color: "white",
          textDecoration: "none",
          background: "#4682B4",
          padding: "8px 14px",
          borderRadius: "6px",
        }}
      >
        Login
      </a>

      <a
        href="/register"
        style={{
          color: "white",
          textDecoration: "none",
          background: "#4682B4",
          padding: "8px 14px",
          borderRadius: "6px",
        }}
      >
        Register
      </a>
    </>
  ) : (
    <>
      <a
        href="/profile"
        style={{
          color: "white",
          textDecoration: "none",
          background: "#4682B4",
          padding: "8px 14px",
          borderRadius: "6px",
        }}
      >
        Profile
      </a>

      <a
        href="/orders"
        style={{
          color: "white",
          textDecoration: "none",
          background: "#4682B4",
          padding: "8px 14px",
          borderRadius: "6px",
        }}
      >
        My Orders
      </a>

      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
        style={{
          background: "#dc3545",
          color: "white",
          border: "none",
          padding: "8px 14px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </>
  )}
</div>
      </div>

      <div style={{ display: "flex", padding: "20px", gap: "20px" }}>

        {/* PRODUCTS */}
        <div style={{ flex: 3 }}>

          <h3>Products</h3>
          <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
  <input
    type="text"
    placeholder="Search products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      flex: 1,
      padding: "8px",
      borderRadius: "5px",
      border: "1px solid #ccc"
    }}
  />

  <select
    value={sort}
    onChange={(e) => setSort(e.target.value)}
    style={{
      padding: "8px",
      borderRadius: "5px"
    }}
  >
    <option value="">Sort</option>
    <option value="low">Price: Low → High</option>
    <option value="high">Price: High → Low</option>
  </select>
</div>


          {/* FILTER */}
          <div style={{ marginBottom: "15px" }}>
            <button onClick={() => setCategory("all")}>All</button>
            <button onClick={() => setCategory("beauty")}>Beauty</button>
            <button onClick={() => setCategory("groceries")}>Groceries</button>
            
          </div>

          {/* GRID */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "20px"
          }}>
            {filtered.map(p => (
              <div key={p.id} style={{
                background: "white",
                padding: "15px",
                borderRadius: "10px",
                textAlign: "center",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
              }}>
                <img src={p.thumbnail} width="120" />
                <h4>{p.title}</h4>
                <p>₹{p.price}</p>

                <button onClick={() => addToCart(p)} style={{
                  background: "#87CEFA",
                  color: "white",
                  padding: "8px",
                  border: "none",
                  width: "100%",
                  borderRadius: "5px"
                }}>
                  Add to Cart
                </button>
                <button
  onClick={() =>
    navigate("/product", {
      state: { product: p },
    })
  }
  style={{
    marginTop: "8px",
    background: "#2563eb",
    color: "white",
    width: "100%",
    padding: "8px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  }}
>
  View Details
</button>
              </div>
            ))}
          </div>
        </div>

        {/* CART */}
        <div style={{
          flex: 1,
          background: "white",
          padding: "15px",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
        }}>
          <h3>🛒 Cart</h3>

          {cart.length === 0
            ? <p>No items</p>
            : cart.map((c, i) => (
              <p key={i}>{c.title}</p>
            ))
          }

          <h4>Total: ₹{total}</h4>

          {/* ADDRESS + LOCATION */}
          <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
            <input
              placeholder="Enter address"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "5px",
                border: "1px solid #ccc"
              }}
            />

            <button onClick={getLocation} style={{
              background: "#87CEFA",
              color: "white",
              border: "none",
              padding: "8px",
              borderRadius: "5px"
            }}>
              📍
            </button>
          </div>

          <button onClick={placeOrder} style={{
            background: "#87CEFA",
            color: "white",
            width: "100%",
            padding: "10px",
            border: "none",
            borderRadius: "6px"
          }}>
            🚚 Place Delivery
          </button>

          {eta && <p style={{ marginTop: "10px" }}>⏱ ETA: {eta} mins</p>}

          {/* MAP */}
          {route.length > 0 && (
            <MapContainer
              center={route[0]}
              zoom={10}
              style={{ height: "250px", marginTop: "10px" }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Polyline positions={route} />
            </MapContainer>
          )}
        </div>

      </div>

    </div>
  )
}

export default App