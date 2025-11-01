import React from 'react';
import './GeometricLogo.css';

export const GeometricLogo = () => {
  return (
    <div className="relative w-[480px] h-[480px] flex items-center justify-center">
      <svg
        width="420"
        height="540"
        viewBox="0 0 280 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="glowing-logo"
        style={{
          animation: 'rotate 18s linear infinite',
          transformOrigin: 'center center',
          filter: 'drop-shadow(0 0 40px rgba(90, 90, 90, 0.35))',
        }}
      >
        <defs>
          {/* Metallic Black - Gunmetal gradient tones */}
          <linearGradient id="topLeftGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5F5F5F" />   {/* steel grey */}
            <stop offset="50%" stopColor="#3E3E3E" />  {/* dark metallic */}
            <stop offset="100%" stopColor="#2A2A2A" /> {/* graphite base */}
          </linearGradient>

          <linearGradient id="topRightGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#707070" />   {/* brushed steel */}
            <stop offset="50%" stopColor="#474747" />  {/* chrome shadow */}
            <stop offset="100%" stopColor="#2F2F2F" /> {/* metal reflection */}
          </linearGradient>

          <linearGradient id="middleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B8B8B" />   {/* silver highlight */}
            <stop offset="40%" stopColor="#555555" />  {/* deep mid-tone */}
            <stop offset="100%" stopColor="#3A3A3A" /> {/* metallic depth */}
          </linearGradient>

          <linearGradient id="bottomLeftGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#505050" />   {/* anodized aluminum */}
            <stop offset="100%" stopColor="#2B2B2B" /> {/* dark edge */}
          </linearGradient>

          <linearGradient id="bottomRightGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8E8E8E" />   {/* glossy silver */}
            <stop offset="50%" stopColor="#4E4E4E" />  {/* reflection line */}
            <stop offset="100%" stopColor="#2D2D2D" /> {/* deep graphite */}
          </linearGradient>

          {/* subtle glossy overlay gradient */}
          <radialGradient id="glossOverlay" cx="50%" cy="30%" r="75%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="60%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>

        {/* main shapes */}
        <path d="M140 20 L140 180 L40 180 Z" fill="url(#topLeftGradient)" opacity="0.95" />
        <path d="M140 20 L240 180 L140 180 Z" fill="url(#topRightGradient)" opacity="0.95" />
        <path d="M40 180 L140 180 L240 180 L140 220 Z" fill="url(#middleGradient)" opacity="0.9" />
        <path d="M40 180 L140 220 L140 340 Z" fill="url(#bottomLeftGradient)" opacity="0.85" />
        <path d="M240 180 L140 340 L140 220 Z" fill="url(#bottomRightGradient)" opacity="0.85" />

        {/* reflective highlights */}
        <path d="M140 20 L240 180 L140 180 Z" fill="url(#glossOverlay)" opacity="0.4" />
        <path d="M40 180 L140 340 L140 220 Z" fill="url(#glossOverlay)" opacity="0.3" />

        {/* slight bevel reflections */}
        <path d="M140 180 L190 180 L140 200 Z" fill="url(#topRightGradient)" opacity="0.2" />
        <path d="M140 180 L90 180 L140 200 Z" fill="url(#topLeftGradient)" opacity="0.2" />

        {/* rotation animation */}
        <style>{`
          @keyframes rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </svg>
    </div>
  );
};
