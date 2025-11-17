'use client';

import { useEffect, useState } from 'react';

interface EmailCardProps {
  active?: boolean;
  delay?: number;
}

export default function EmailCard({ active = true, delay = 900 }: EmailCardProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!active) {
      setMounted(false);
      return;
    }

    const timer = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(timer);
  }, [active, delay]);

  return (
    <div
      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 transition-all duration-700 ${
        mounted ? 'opacity-100 translate-x-[-50%]' : 'opacity-0 translate-x-[-30%]'
      }`}
    >
      <div className="bg-gradient-to-b from-white via-white/80 to-white/0 rounded-t-lg p-6 shadow-2xl">
        <div className="text-center mb-4">
          <h3 className="text-2xl font-extrabold text-[#111112] tracking-tight font-['Bespoke_Slab',serif]">
            pento
          </h3>
        </div>

        <div className="rounded-md overflow-hidden mb-4">
          <img
            src="https://framerusercontent.com/images/vdaXSChDAzJl2bUcRpnXzCnHIU.png?width=1184&height=480"
            alt="Event"
            className="w-full h-auto"
          />
        </div>

        <h4 className="text-lg font-bold leading-tight mb-2 font-['Bespoke_Slab',serif]">
          <span className="underline decoration-dotted decoration-2 underline-offset-2 text-[#2E677D]">
            Cultural Events
          </span>{' '}
          <span className="underline decoration-dotted decoration-2 underline-offset-2 text-[#575FAD]">
            Around You
          </span>
        </h4>

        <p className="text-xs leading-relaxed mb-4 text-[#4D4613] font-['Bespoke_Slab',serif]">
          <span className="underline decoration-dotted decoration-2 underline-offset-2 text-[#824615]">
            Discover the current
          </span>{' '}
          and{' '}
          <span className="underline decoration-dotted decoration-2 underline-offset-2">
            upcoming cultural events that bring international talent
          </span>
          .
        </p>

        <button className="w-full bg-[#32F28B] opacity-50 rounded py-2 px-4 text-[#2C3C2B] text-xs font-medium font-['Bespoke_Slab',serif]">
          Explore Events Near You ›
        </button>

        <div className="grid grid-cols-4 gap-2 mt-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="border border-dashed border-[#111112] opacity-20 rounded h-8"
            />
          ))}
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2 mb-2">
            <p className="text-sm font-medium text-white">Person F</p>
            <div className="flex items-center gap-1">
              <span className="text-xs text-[#FDE5DB] opacity-70">Culture</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 12 12"
                className="w-3 h-3 opacity-70"
                fill="rgb(253, 229, 219)"
              >
                <path d="M 9.772 5.648 C 9.72 5.7 9.658 5.742 9.59 5.77 C 9.521 5.799 9.448 5.813 9.374 5.813 C 9.3 5.813 9.227 5.799 9.158 5.77 C 9.09 5.742 9.028 5.7 8.976 5.648 L 6.562 3.234 L 6.562 10.125 C 6.562 10.274 6.503 10.417 6.397 10.523 C 6.292 10.628 6.149 10.688 5.999 10.688 C 5.85 10.688 5.707 10.628 5.602 10.523 C 5.496 10.417 5.437 10.274 5.437 10.125 L 5.437 3.234 L 3.022 5.648 C 2.917 5.754 2.773 5.813 2.624 5.813 C 2.475 5.813 2.331 5.754 2.226 5.648 C 2.12 5.542 2.061 5.399 2.061 5.25 C 2.061 5.1 2.12 4.957 2.226 4.851 L 5.601 1.476 C 5.653 1.424 5.715 1.382 5.783 1.354 C 5.852 1.325 5.925 1.311 5.999 1.311 C 6.073 1.311 6.146 1.325 6.215 1.354 C 6.283 1.382 6.345 1.424 6.397 1.476 L 9.772 4.851 C 9.825 4.903 9.867 4.965 9.895 5.034 C 9.923 5.102 9.938 5.176 9.938 5.25 C 9.938 5.324 9.923 5.397 9.895 5.465 C 9.867 5.534 9.825 5.596 9.772 5.648 Z" />
              </svg>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-[#FDE5DB] opacity-70">Local</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 12 12"
                className="w-3 h-3 opacity-70"
                fill="rgb(253, 229, 219)"
              >
                <path d="M 9.772 5.648 C 9.72 5.7 9.658 5.742 9.59 5.77 C 9.521 5.799 9.448 5.813 9.374 5.813 C 9.3 5.813 9.227 5.799 9.158 5.77 C 9.09 5.742 9.028 5.7 8.976 5.648 L 6.562 3.234 L 6.562 10.125 C 6.562 10.274 6.503 10.417 6.397 10.523 C 6.292 10.628 6.149 10.688 5.999 10.688 C 5.85 10.688 5.707 10.628 5.602 10.523 C 5.496 10.417 5.437 10.274 5.437 10.125 L 5.437 3.234 L 3.022 5.648 C 2.917 5.754 2.773 5.813 2.624 5.813 C 2.475 5.813 2.331 5.754 2.226 5.648 C 2.12 5.542 2.061 5.399 2.061 5.25 C 2.061 5.1 2.12 4.957 2.226 4.851 L 5.601 1.476 C 5.653 1.424 5.715 1.382 5.783 1.354 C 5.852 1.325 5.925 1.311 5.999 1.311 C 6.073 1.311 6.146 1.325 6.215 1.354 C 6.283 1.382 6.345 1.424 6.397 1.476 L 9.772 4.851 C 9.825 4.903 9.867 4.965 9.895 5.034 C 9.923 5.102 9.938 5.176 9.938 5.25 C 9.938 5.324 9.923 5.397 9.895 5.465 C 9.867 5.534 9.825 5.596 9.772 5.648 Z" />
              </svg>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-[#FDE5DB] opacity-70">Casual</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 12 12"
                className="w-3 h-3 opacity-70"
                fill="rgb(253, 229, 219)"
              >
                <path d="M 9.772 5.648 C 9.72 5.7 9.658 5.742 9.59 5.77 C 9.521 5.799 9.448 5.813 9.374 5.813 C 9.3 5.813 9.227 5.799 9.158 5.77 C 9.09 5.742 9.028 5.7 8.976 5.648 L 6.562 3.234 L 6.562 10.125 C 6.562 10.274 6.503 10.417 6.397 10.523 C 6.292 10.628 6.149 10.688 5.999 10.688 C 5.85 10.688 5.707 10.628 5.602 10.523 C 5.496 10.417 5.437 10.274 5.437 10.125 L 5.437 3.234 L 3.022 5.648 C 2.917 5.754 2.773 5.813 2.624 5.813 C 2.475 5.813 2.331 5.754 2.226 5.648 C 2.12 5.542 2.061 5.399 2.061 5.25 C 2.061 5.1 2.12 4.957 2.226 4.851 L 5.601 1.476 C 5.653 1.424 5.715 1.382 5.783 1.354 C 5.852 1.325 5.925 1.311 5.999 1.311 C 6.073 1.311 6.146 1.325 6.215 1.354 C 6.283 1.382 6.345 1.424 6.397 1.476 L 9.772 4.851 C 9.825 4.903 9.867 4.965 9.895 5.034 C 9.923 5.102 9.938 5.176 9.938 5.25 C 9.938 5.324 9.923 5.397 9.895 5.465 C 9.867 5.534 9.825 5.596 9.772 5.648 Z" />
              </svg>
            </div>
          </div>
          <p className="text-xs text-white opacity-50 uppercase tracking-wide">
            EMAIL — WEEKENDS — MORNINGS
          </p>
        </div>
      </div>
    </div>
  );
}
