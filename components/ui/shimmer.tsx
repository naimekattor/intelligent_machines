'use client'
import Link from 'next/link';
import React from 'react';

export default function ShimmerButton() {
  return (
    <div className="inline-block">
      <style>{`
        @keyframes shimmer-spin {
          0% { --angle: 0deg; }
          100% { --angle: 360deg; }
        }
        
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>

      <Link className="relative inline-flex items-center justify-center p-[1.5px] rounded-full overflow-visible group"
      href={"#contact"}
      >
        {/* Shimmer border */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'conic-gradient(from var(--angle), transparent 25%, #06b6d4, transparent 50%)',
            animation: 'shimmer-spin 2.5s linear infinite',
          }}
        />

        {/* Bottom glowing shadow */}
        <div 
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-4/5 h-6 rounded-full blur-xl"
          style={{
            background: 'linear-gradient(90deg, transparent, #06b6d4, #8b5cf6, #06b6d4, transparent)',
            animation: 'glow-pulse 2s ease-in-out infinite',
          }}
        />

        {/* Additional outer glow */}
        <div 
          className="absolute inset-0 rounded-full opacity-50 blur-md"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.4) 0%, transparent 70%)',
          }}
        />

        {/* Button content */}
        <span className="relative z-10 inline-flex items-center justify-center w-full h-full px-8 py-3 text-white font-semibold bg-black rounded-full
          transition-all duration-300 group-hover:bg-gray-900
          border border-gray-800"
        >
          Book a Free Consultation
        </span>
      </Link>
    </div>
  );
}