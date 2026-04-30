import { useState } from "react"
import { useNavigate } from "react-router-dom"

function AdminLogin() {

  const [id, setId] = useState("")
  const [pwd, setPwd] = useState("")
  const navigate = useNavigate()

  const login = () => {
    if (id === "admin" && pwd === "1234") {
      navigate("/dashboard")
    } else {
      alert("Invalid credentials")
    }
  }

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f1f3f6"
    }}>

      <div style={{
        background: "white",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        width: "300px",
        textAlign: "center"
      }}>
        <h2 style={{ marginBottom: "20px" }}>Admin Login</h2>

        <input
          placeholder="ID"
          value={id}
          onChange={e => setId(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={pwd}
          onChange={e => setPwd(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <button onClick={login} style={{
          width: "100%",
          padding: "10px",
          background: "#2874f0",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}>
          Login
        </button>
      </div>

    </div>
  )
}

export default AdminLogin