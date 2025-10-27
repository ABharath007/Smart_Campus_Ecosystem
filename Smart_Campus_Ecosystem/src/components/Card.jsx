import React from 'react';

export default function Card({ className = '', children, animated = true, ...props }) {
  const animationClass = animated ? 'card-animate hover-lift transition-smooth' : '';
  
  return (
    <div
      className={`bg-gray-800 rounded-lg shadow-md hover:shadow-lg border border-gray-700 ${animationClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
