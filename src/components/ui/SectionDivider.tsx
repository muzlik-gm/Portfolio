"use client";


interface SectionDividerProps {
  type?: "wave" | "layered-wave";
  className?: string;
  flip?: boolean;
}

export function SectionDivider({ 
  className = "", 
  flip = false 
}: SectionDividerProps) {
  return (
    <div className={`relative w-full h-12 flex items-center overflow-hidden bg-[#60594d] ${className}`}>
      <div className="absolute inset-0 halftone-pattern-subtle opacity-30" />
      <div className={`w-full h-1 bg-white/20 ${flip ? 'mb-auto' : 'mt-auto'}`} />
    </div>
  );
}