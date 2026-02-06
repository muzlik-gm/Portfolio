"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CursorTrail() {
  const prefersReducedMotion = useReducedMotion();
  
  // Disable cursor trail completely for better performance
  return null;
            delay: (i + 1) * 0.03,
          }}
          style={{
            opacity: 0.4 - i * 0.15,
          }}
        />
      ))}
    </motion.div>
  );
}