import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { Header } from "./components/Header";
import HomePage from "./pages/HomePage";
import Stake from "./pages/Stake";
import InboxView from "./pages/InboxView"; // 🔹 Import the InboxView component

// 🔹 Wrapper to pass inbox data via router state
function InboxViewWrapper() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const inbox = state?.inbox;

  if (!inbox) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-gray-500">
        <p className="text-lg">No inbox found.</p>
        <button
          onClick={() => navigate("/stake")}
          className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <InboxView
      inbox={inbox}
      onExpired={() => {
        alert("Inbox expired. Returning to stake page.");
        navigate("/stake");
      }}
    />
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 relative overflow-hidden">
        <Header />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/stake" element={<Stake />} />
          <Route path="/inbox" element={<InboxViewWrapper />} /> {/* 🔹 Added Inbox route */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
