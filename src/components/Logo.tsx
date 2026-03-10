import React from "react";
import { Link } from "react-router-dom";

export const Logo = ({ className = "h-10 w-auto" }: { className?: string }) => {
  return (
    <Link to="/" className="flex items-center gap-2 group" style={{ direction: "ltr" }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="200"
        height="60"
        viewBox="0 0 200 60"
        fill="none"
        className={className}
        aria-label="Nisab.ai Logo"
        style={{ direction: "ltr" }}
        {...{ fetchpriority: "high" } as React.SVGAttributes<SVGSVGElement>}
      >
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* Simplified 8-Pointed Star Icon */}
        <g transform="translate(10, 10)">
          <path
            d="M0 2 L2 0 L38 0 L40 2 L40 38 L38 40 L2 40 L0 38 Z"
            stroke="url(#goldGradient)"
            strokeWidth="3"
            fill="none"
          />
          <g transform="rotate(45, 20, 20)">
            <path
              d="M0 2 L2 0 L38 0 L40 2 L40 38 L38 40 L2 40 L0 38 Z"
              stroke="url(#goldGradient)"
              strokeWidth="3"
              fill="none"
            />
          </g>
          <circle cx="0" cy="0" r="3" fill="#D97706" />
          <circle cx="40" cy="0" r="3" fill="#D97706" />
          <circle cx="40" cy="40" r="3" fill="#D97706" />
          <circle cx="0" cy="40" r="3" fill="#D97706" />
          
          <text
            x="20" y="28"
            fontSize="22" fontFamily="Inter, sans-serif" fontWeight="900"
            fill="#0F172A" textAnchor="middle"
          >
            N
          </text>
        </g>

        {/* Text */}
        <text
          x="70"
          y="38"
          fill="#1E4D3B"
          style={{ fontSize: "32px", fontFamily: "Inter, sans-serif", fontWeight: 800 }}
        >
          Nisab
        </text>
        <text
          x="158"
          y="38"
          fill="#4FA78A"
          style={{ fontSize: "32px", fontFamily: "Inter, sans-serif", fontWeight: 500 }}
        >
          .ai
        </text>
      </svg>
    </Link>
  );
};
