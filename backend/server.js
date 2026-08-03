const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const connectDB = require("./config/db")

dotenv.config()
connectDB()

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/orders", require("./routes/orderRoutes"))
app.use("/api/admin", require("./routes/adminRoutes"))
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/user", require("./routes/userRoutes"));
app.listen(5000, () => console.log("Server running on 5000"))