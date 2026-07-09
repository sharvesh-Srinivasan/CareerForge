import React from 'react';

const Logo = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 120 120" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1E3A8A"/>
        <stop offset="1" stopColor="#020617"/>
      </linearGradient>
      <linearGradient id="cGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFFFFF"/>
        <stop offset="1" stopColor="#CBD5E1"/>
      </linearGradient>
      <linearGradient id="fGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop stopColor="#3B82F6"/>
        <stop offset="1" stopColor="#93C5FD"/>
      </linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.3"/>
      </filter>
    </defs>

    <rect width="120" height="120" rx="28" fill="url(#bg)"/>
    
    <g filter="url(#shadow)">
      <path d="M 82 35 A 32 32 0 1 0 82 85" fill="none" stroke="url(#cGrad)" strokeWidth="14" strokeLinecap="round"/>
      <path d="M 46 25 L 46 95 M 46 35 L 82 35 M 46 62 L 72 62" fill="none" stroke="url(#fGrad)" strokeWidth="14" strokeLinecap="round"/>
    </g>
  </svg>
);

export default Logo;
