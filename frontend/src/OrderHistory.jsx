import { useEffect, useState } from "react";
import axios from "axios";

function OrderHistory() {
  const [orders, setOrders] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/user/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setOrders(res.data.orders);
      })
      .catch(() => {
        alert("Unable to load orders");
      });
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No Orders Found</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <p>
              <b>Customer:</b> {order.customerName}
            </p>

            <p>
              <b>Delivery:</b> {order.deliveryAddress}
            </p>

            <p>
              <b>ETA:</b> {order.eta} mins
            </p>

            <p>
              <b>Total Items:</b> {order.items.length}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default OrderHistory;