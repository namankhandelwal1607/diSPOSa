import React, { useEffect, useState } from "react";
import { Droplet, Mail } from "lucide-react";
import { useNavigate, useLocation, Link } from "react-router-dom";

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isStakeMode, setIsStakeMode] = useState(location.pathname === "/stake");

  // Update toggle button text when route changes
  useEffect(() => {
    setIsStakeMode(location.pathname === "/stake");
  }, [location.pathname]);

  // Toggle between Stake and Withdraw routes
  const handleToggle = () => {
    const nextPath = isStakeMode ? "/withdraw" : "/stake";
    navigate(nextPath);
  };

  // Simulated wallet connect/disconnect for UI only
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  const handleWalletClick = () => {
    if (isWalletConnected) {
      setIsWalletConnected(false);
      alert("Wallet disconnected (UI only)");
    } else {
      setIsWalletConnected(true);
      alert("Wallet connected (UI only)");
    }
  };

  return (
    <header className="w-full px-8 py-6 flex items-center justify-between">
      {/* Logo */}
      <Link to="/" className="flex items-center space-x-2">
        <Droplet className="w-8 h-8 text-black" />
        <span className="text-2xl font-bold text-black tracking-wide">diSPOSa</span>
      </Link>

      {/* Navigation (static links) */}
      

      {/* Conditional Buttons */}
      {location.pathname === "/stake" || location.pathname === "/withdraw" ? (
        <div className="flex items-center space-x-4">
         
          <button
            onClick={handleWalletClick}
            className={`${
              isWalletConnected ? "bg-gray-200 text-black" : "bg-black text-white"
            } px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors`}
          >
            {isWalletConnected ? "Cook Mail" : "Cook Mail"}
          </button>
        </div>
      ) : (
        <button
                  onClick={() => navigate("/stake")}
                  className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors flex items-center space-x-2"
                >
                  <Mail className="w-5 h-5" />
                  <span>Cook Mail</span>
                </button>
      )}
    </header>
  );
};
