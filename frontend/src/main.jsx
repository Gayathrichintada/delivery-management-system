import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import ProductDetails from "./ProductDetails";
import Login from "./Login";
import Register from "./Register";
import Profile from "./Profile";
import OrderHistory from "./OrderHistory";

import App from './App'
import AdminLogin from './AdminLogin'
import AdminDashboard from './AdminDashboard'

import "leaflet/dist/leaflet.css"

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/dashboard" element={<AdminDashboard />} />
      <Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/profile" element={<Profile />} />
<Route path="/product" element={<ProductDetails />} />
<Route path="/orders" element={<OrderHistory />} />
<Route path="/product/:id" element={<ProductDetails />} />
    </Routes>
  </BrowserRouter>
)