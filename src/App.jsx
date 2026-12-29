import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./Components/Sidebar";
import Navbar from "./Components/Navbar";
import Dashboard from "./pages/Dashboard";
import Hotel from "./pages/Hotel";
import Dishes from "./pages/Dishes";
import CreateOrder from "./pages/CreateOrder";
import OrderHistory from "./pages/OrderHistory";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="app-layout">
        {sidebarOpen && (
          <div
            className="sidebar-overlay"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className={`sidebar-wrapper ${sidebarOpen ? "show" : ""}`}>
          <Sidebar closeSidebar={() => setSidebarOpen(false)} />
        </div>

        <main className="main-content">
          <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

          <div className="page-container">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/hotels" element={<Hotel />} />
              <Route path="/dishes" element={<Dishes />} />
              <Route path="/create-order" element={<CreateOrder />} />
              <Route path="/history" element={<OrderHistory />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;