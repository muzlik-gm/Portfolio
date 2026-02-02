"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Typography } from "@/components/ui";

export function LoadingAnimation() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-50 bg-background flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }} // Simplified transition
        >
          <div className="text-center space-y-8">
            {/* Logo Animation - Optimized */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }} // Faster transition
            >
              <Typography variant="hero" className="text-accent">
                H
              </Typography>
            </motion.div>

            {/* Progress Bar */}
            <div className="w-64 mx-auto space-y-4">
              <div className="h-1 bg-surface rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Typography variant="body" className="text-foreground/60 text-sm">
                  Loading experience...
                </Typography>
              </motion.div>
            </div>

            {/* Floating Elements - Reduced for performance */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {Array.from({ length: 4 }).map((_, i) => ( // Reduced from 6 to 4
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-accent/30 rounded-full"
                  style={{
                    left: `${25 + i * 20}%`, // Spread further apart
                    top: `${35 + (i % 2) * 30}%`,
                  }}
                  animate={{
                    y: [0, -15, 0], // Reduced movement
                    opacity: [0.3, 0.6, 0.3], // Reduced opacity range
                  }}
                  transition={{
                    duration: 3 + i * 0.7, // Increased duration for less frequent updates
                    repeat: Infinity,
                    delay: i * 0.3, // Increased delay
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}