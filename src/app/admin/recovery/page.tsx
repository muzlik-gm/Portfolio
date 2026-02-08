'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Typography } from '@/components/ui';
import { scrollReveal } from '@/lib/animations';
import { Shield, AlertTriangle } from 'lucide-react';

/**
 * PRIVATE ADMIN RECOVERY PAGE
 * 
 * This page is intentionally hidden and requires a secret key.
 * It's designed for portfolio admin use only - not for public access.
 * 
 * Access: /admin/recovery?key=YOUR_SECRET_KEY
 */

function AdminRecoveryForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const secretKey = searchParams.get('key');

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [accessDenied, setAccessDenied] = useState(false);

  // Check if secret key is provided
  useEffect(() => {
    if (!secretKey) {
      setAccessDenied(true);
    }
  }, [secretKey]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          email,
          secret: secretKey 
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(true);
      } else {
        setError(data.error?.message || 'Failed to send recovery email. Please check your credentials.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Access denied screen
  if (accessDenied) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-background via-surface/20 to-background flex items-center justify-center p-4">
        <motion.div
          className="max-w-md w-full bg-background/95 backdrop-blur-md rounded-3xl p-8 border-2 border-red-500/20 shadow-2xl"
          variants={scrollReveal}
          initial="hidden"
          animate="visible"
        >
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-4">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <Typography variant="heading" className="text-foreground mb-2 text-xl">
              Access Denied
            </Typography>
            <Typography variant="body" className="text-foreground/70 mb-6 text-sm">
              This page is private and requires proper authorization.
            </Typography>
            <button
              onClick={() => router.push('/admin/login')}
              className="px-6 py-3 text-white bg-accent hover:bg-accent/90 rounded-xl font-medium transition-colors"
            >
              Return to Login
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Success screen
  if (success) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-background via-surface/20 to-background flex items-center justify-center p-4">
        <motion.div
          className="max-w-md w-full bg-background/95 backdrop-blur-md rounded-3xl p-8 border-2 border-accent/20 shadow-2xl"
          variants={scrollReveal}
          initial="hidden"
          animate="visible"
        >
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
              <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <Typography variant="heading" className="text-foreground mb-2 text-xl">
              Recovery Email Sent
            </Typography>
            <Typography variant="body" className="text-foreground/70 mb-6 text-sm">
              If an account exists with that email, recovery instructions have been sent.
              Check your inbox and spam folder.
            </Typography>
            <div className="space-y-3">
              <button
                onClick={() => router.push('/admin/login')}
                className="block w-full px-4 py-3 text-center text-white bg-accent hover:bg-accent/90 rounded-xl font-medium transition-colors"
              >
                Return to Login
              </button>
              <button
                onClick={() => {
                  setSuccess(false);
                  setEmail('');
                }}
                className="block w-full px-4 py-3 text-center text-foreground/70 hover:text-foreground font-medium transition-colors"
              >
                Send Another Email
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Recovery form
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-background via-surface/20 to-background flex items-center justify-center p-4">
      {/* Subtle Background Pattern */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-accent/5 rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-primary/5 rounded-2xl rotate-45" />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-sm sm:max-w-md"
        variants={scrollReveal}
        initial="hidden"
        animate="visible"
      >
        <div className="bg-background/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 border-2 border-accent/20 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
              <Shield className="text-background" size={32} />
            </div>
            <Typography variant="heading" className="text-foreground mb-2 text-xl sm:text-2xl">
              Account Recovery
            </Typography>
            <Typography variant="body" className="text-foreground/70 text-sm sm:text-base">
              Enter your admin email to receive recovery instructions
            </Typography>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl"
              >
                <Typography variant="body" className="text-red-600 text-sm">
                  {error}
                </Typography>
              </motion.div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-2">
                Admin Email
              </label>
              <motion.input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 sm:py-4 bg-surface/30 border-2 border-accent/30 rounded-xl text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent focus:bg-surface/50 focus:ring-2 focus:ring-accent/20 transition-all duration-300 text-sm sm:text-base"
                placeholder="your-email@example.com"
                disabled={loading}
                whileFocus={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              />
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <button
                type="submit"
                disabled={loading}
                className="w-full px-4 py-3 sm:py-4 text-sm sm:text-base font-medium bg-accent text-background rounded-xl hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                    <span>Sending...</span>
                  </div>
                ) : (
                  'Send Recovery Email'
                )}
              </button>
            </motion.div>

            <div className="text-center">
              <button
                type="button"
                onClick={() => router.push('/admin/login')}
                className="text-sm text-accent hover:text-accent/80 font-medium transition-colors hover:underline"
              >
                ← Back to Login
              </button>
            </div>
          </form>

          <div className="mt-6 sm:mt-8 text-center">
            <Typography variant="body" className="text-foreground/40 text-xs">
              Private Access Only • Authorized Use Required
            </Typography>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function AdminRecoveryPage() {
  return (
    <Suspense fallback={
      <div className="fixed inset-0 bg-gradient-to-br from-background via-surface/20 to-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin mx-auto mb-4" />
          <Typography variant="body" className="text-foreground/60">
            Loading...
          </Typography>
        </div>
      </div>
    }>
      <AdminRecoveryForm />
    </Suspense>
  );
}
