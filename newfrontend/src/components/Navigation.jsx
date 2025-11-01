import React from "react";
import { NavLink } from "react-router-dom";
import { Globe, Settings, Wallet } from "lucide-react";

// 🌐 Globe Button
const GlobeButton = () => (
  <button className="p-2 text-white hover:text-[#00FFD1] rounded-full transition-colors">
    <Globe className="w-5 h-5" />
  </button>
);

// ⚙️ Settings Button
const SettingsButton = () => (
  <button className="p-2 text-white hover:text-[#00FFD1] rounded-full transition-colors">
    <Settings className="w-5 h-5" />
  </button>
);

// 💼 Static Connect Wallet Button
const ConnectWalletButton = () => (
  <div className="flex items-center space-x-2 bg-[#00FFD1] text-[#0D1117] px-4 py-2 rounded-lg">
    <Wallet className="w-4 h-4" />
    <span className="font-medium">Connect</span>
  </div>
);

const Navigation = () => {
  return (
    <nav className="flex items-center justify-between px-4 py-2 bg-[#0F1A1F] border-b border-gray-800 w-full">
      {/* Left: Logo + Links */}
      <div className="flex items-center space-x-8">
        {/* Logo */}
        <NavLink to="/" className="flex items-center space-x-2">
          <span className="text-white font-semibold text-lg">TeachX</span>
        </NavLink>

        {/* Main Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? "text-[#00FFD1]" : "text-white hover:text-[#00FFD1]"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/stock"
            className={({ isActive }) =>
              `px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? "text-[#00FFD1]" : "text-white hover:text-[#00FFD1]"
              }`
            }
          >
            Create
          </NavLink>
          <NavLink
            to="/saved"
            className={({ isActive }) =>
              `px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? "text-[#00FFD1]" : "text-white hover:text-[#00FFD1]"
              }`
            }
          >
            Buy
          </NavLink>
          <NavLink
            to="/crypto"
            className={({ isActive }) =>
              `px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? "text-[#00FFD1]" : "text-white hover:text-[#00FFD1]"
              }`
            }
          >
            Crypto
          </NavLink>
          <NavLink
            to="/trending"
            className={({ isActive }) =>
              `px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? "text-[#00FFD1]" : "text-white hover:text-[#00FFD1]"
              }`
            }
          >
            Trending
          </NavLink>
        </div>
      </div>

      {/* Right: Buttons */}
      <div className="flex items-center space-x-4">
        <GlobeButton />
        <SettingsButton />
        <ConnectWalletButton />
      </div>
    </nav>
  );
};

export default Navigation;
