
import React from 'react';

export const ThinkingIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    {...props}
  >
    <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        d="M8.25 3.75H19.5M8.25 6.75H19.5M8.25 9.75H19.5M8.25 12.75H19.5M8.25 15.75H19.5M8.25 18.75H19.5M3.75 16.5a3 3 0 11-3-3 3 3 0 013 3zM3.75 8.25a3 3 0 11-3-3 3 3 0 013 3zM3.75 12a3 3 0 100-6 3 3 0 000 6z" 
    />
    <path 
        strokeLinecap="round" 
        strokeLinejoin="round"
        d="M12.75 3.75h-4.5a2.25 2.25 0 00-2.25 2.25v13.5a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25h-1.5m-3.75 4.5l-1.5-1.5m0 0l-1.5 1.5m1.5-1.5v12" 
    />
  </svg>
);
