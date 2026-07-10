import React from 'react';
import { useLocation } from 'react-router-dom';

export default function BlueprintBackground() {
  const location = useLocation();
  const path = location.pathname;

  let patternMinor = "gridMinor";
  let patternMajor = "gridMajor";

  if (path === '/explore') {
    patternMinor = "diagLeftMinor";
    patternMajor = "diagLeftMajor";
  } else if (path === '/campus-life') {
    patternMinor = "vertMinor";
    patternMajor = "vertMajor";
  } else if (path === '/community') {
    patternMinor = "diagRightMinor";
    patternMajor = "diagRightMajor";
  } else if (path === '/academics') {
    patternMinor = "horizMinor";
    patternMajor = "horizMajor";
  } else if (path === '/visitor-guide') {
    patternMinor = "wavyMinor";
    patternMajor = "wavyMajor";
  }

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      
      {/* Layer 1: Fine paper grain texture & noise */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.35,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        mixBlendMode: 'multiply'
      }}></div>

      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          {/* Default Grid */}
          <pattern id="gridMinor" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.15" />
          </pattern>
          <pattern id="gridMajor" width="300" height="300" patternUnits="userSpaceOnUse">
            <path d="M 300 0 L 0 0 0 300" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.3" />
          </pattern>

          {/* Diagonal Left */}
          <pattern id="diagLeftMinor" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 60" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.15" />
          </pattern>
          <pattern id="diagLeftMajor" width="300" height="300" patternUnits="userSpaceOnUse">
            <path d="M 300 0 L 0 300" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.3" />
          </pattern>

          {/* Diagonal Right */}
          <pattern id="diagRightMinor" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 0 0 L 60 60" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.15" />
          </pattern>
          <pattern id="diagRightMajor" width="300" height="300" patternUnits="userSpaceOnUse">
            <path d="M 0 0 L 300 300" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.3" />
          </pattern>

          {/* Vertical Strips */}
          <pattern id="vertMinor" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 0 0 L 0 60" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.15" />
          </pattern>
          <pattern id="vertMajor" width="300" height="300" patternUnits="userSpaceOnUse">
            <path d="M 0 0 L 0 300" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.3" />
          </pattern>

          {/* Horizontal Strips */}
          <pattern id="horizMinor" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 0 0 L 60 0" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.15" />
          </pattern>
          <pattern id="horizMajor" width="300" height="300" patternUnits="userSpaceOnUse">
            <path d="M 0 0 L 300 0" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.3" />
          </pattern>

          {/* Wavy Vertical Lines */}
          <pattern id="wavyMinor" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 30 0 Q 60 15, 30 30 T 30 60" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.15" />
          </pattern>
          <pattern id="wavyMajor" width="300" height="300" patternUnits="userSpaceOnUse">
            <path d="M 150 0 Q 300 75, 150 150 T 150 300" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.3" />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill={`url(#${patternMinor})`} />
        <rect width="100%" height="100%" fill={`url(#${patternMajor})`} />
      </svg>
    </div>
  );
}

