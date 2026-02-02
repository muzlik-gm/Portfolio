"use client";

// Optimized static background - no animations for better performance
export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Static gradient - optimized with CSS variables for better performance */}
      <div
        className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl top-1/4 left-1/4"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)", // Using HSL for better performance
        }}
      />

      {/* Subtle grid pattern - static CSS for best performance */}
      <div
        className="absolute inset-0 opacity-[0.015]" // Reduced opacity slightly
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--accent)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--accent)) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px", // Increased size for less visual density
        }}
      />
    </div>
  );
}