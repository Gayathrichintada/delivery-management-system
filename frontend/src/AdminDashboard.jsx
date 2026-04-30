import { useEffect, useState } from "react"
import axios from "axios"

function AdminDashboard() {

  const [data, setData] = useState({})
  const [orders, setOrders] = useState([])
  const [tab, setTab] = useState("placed")

  // FETCH DATA
  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/analytics")
      .then(res => setData(res.data))

    axios.get("http://localhost:5000/api/orders/all")
      .then(res => setOrders(res.data))
  }, [])

  return (
    <div style={{ background: "#f5f3ff", minHeight: "100vh", padding: "20px" }}>

      <h1>📊 Admin Dashboard</h1>

      {/* CARDS */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <Card title="Total Orders" value={data.totalOrders} color="#6d28d9" />
        <Card title="Delivered" value={data.delivered} color="#16a34a" />
        <Card title="Pending" value={data.pending} color="#f59e0b" />
      </div>

      {/* TABS */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setTab("placed")} style={{
          marginRight: "10px",
          padding: "8px 12px",
          background: tab === "placed" ? "#7c3aed" : "#ddd",
          color: tab === "placed" ? "white" : "black",
          border: "none",
          borderRadius: "5px"
        }}>
          Placed Orders
        </button>

        <button onClick={() => setTab("delivered")} style={{
          padding: "8px 12px",
          background: tab === "delivered" ? "#16a34a" : "#ddd",
          color: tab === "delivered" ? "white" : "black",
          border: "none",
          borderRadius: "5px"
        }}>
          Delivered Orders
        </button>
      </div>

      {/* ORDERS LIST */}
      <div style={{
        background: "white",
        marginTop: "20px",
        padding: "20px",
        borderRadius: "10px"
      }}>

        <h3>
          {tab === "placed" ? "Placed Orders" : "Delivered Orders"}
        </h3>

        {orders
          .filter(o =>
            tab === "placed"
              ? o.status === "Placed"
              : o.status === "Delivered"
          )
          .map((o, i) => (
            <div key={i} style={{
              borderBottom: "1px solid #eee",
              padding: "10px 0"
            }}>

              <p><b>Customer:</b> {o.customerName}</p>

              <p><b>Address:</b> {o.deliveryAddress}</p>

              <p><b>Items:</b></p>
              <ul>
                {o.items.map((item, idx) => (
                  <li key={idx}>
                    {item.name} - ₹{item.price}
                  </li>
                ))}
              </ul>

              <p><b>Status:</b> {o.status}</p>

              {/* OPTIONAL BUTTON */}
              {o.status === "Placed" && (
                <button
                  onClick={async () => {
                    await axios.put(`http://localhost:5000/api/orders/${o._id}`)
                    window.location.reload()
                  }}
                  style={{
                    background: "#16a34a",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Mark Delivered
                </button>
              )}

            </div>
          ))}

      </div>

    </div>
  )
}

// CARD COMPONENT
function Card({ title, value, color }) {
  return (
    <div style={{
      flex: 1,
      background: color,
      color: "white",
      padding: "20px",
      borderRadius: "10px",
      textAlign: "center"
    }}>
      <h3>{title}</h3>
      <h1>{value || 0}</h1>
    </div>
  )
}

export default AdminDashboard