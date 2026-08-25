import React from 'react';

const Logo = ({ size = 24, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Sleek dark gradient background */}
    <rect width="48" height="48" rx="12" fill="url(#cf-gradient)" />
    
    {/* Stylized 'C' */}
    <path 
      d="M 32 16 L 20 16 C 15.5 16 14 17.5 14 22 L 14 26 C 14 30.5 15.5 32 20 32 L 32 32" 
      stroke="white" 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
    
    {/* Stylized 'F' accent */}
    <path 
      d="M 22 24 L 30 24" 
      stroke="#60A5FA" 
      strokeWidth="4" 
      strokeLinecap="round" 
    />
    
    <defs>
      <linearGradient id="cf-gradient" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0F172A" />
        <stop offset="1" stopColor="#1E3A8A" />
      </linearGradient>
    </defs>
  </svg>
);

export default Logo;
