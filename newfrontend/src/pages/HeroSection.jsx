import React from "react";
import { Droplet, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex items-center justify-center px-8 max-w-2xl">
      <div className="text-left w-full">
        <h1 className="text-7xl font-light text-black leading-tight mb-6 tracking-wide">
          Stay Online
          <br />
          Stay unseen with
          <br />
          <span className="font-bold tracking-wider">diSPOSa</span>
        </h1>

        <p className="text-xl text-gray-600 mb-12 font-light tracking-wide">
          Reducing your digital footprint one click at a time. Browse the web
          anonymously with dISPOSA.
        </p>

        <button
          onClick={() => navigate("/stake")}
          className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors flex items-center space-x-2"
        >
          <Mail className="w-5 h-5" />
          <span>Cook Mail</span>
        </button>
      </div>
    </div>
  );
};
