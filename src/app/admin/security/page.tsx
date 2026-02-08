'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Typography, Button, Card } from '@/components/ui';
import { scrollReveal, staggerContainer } from '@/lib/animations';
import { Shield, Key, Activity, AlertTriangle, CheckCircle, XCircle, Clock } from 'lucide-react';

interface SecurityLog {
  _id: string;
  eventType: string;
  success: boolean;
  ipAddress?: string;
  userAgent?: string;
  details?: string;
  createdAt: string;
}

interface SecurityStats {
  totalEvents: number;
  successfulLogins: number;
  failedLogins: number;
  passwordChanges: number;
  suspiciousActivities: number;
  eventsByType: Record<string, number>;
}

export default function SecurityPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [logs, setLogs] = useState<SecurityLog[]>([]);
  const [stats, setStats] = useState<SecurityStats | null>(null);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // Password strength indicator
  const [passwordStrength, setPasswordStrength] = useState({
    hasMinLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false,
  });

  useEffect(() => {
    const password = passwordForm.newPassword;
    setPasswordStrength({
      hasMinLength: password.length >= 8,
      hasUpperCase: /[A-Z]/.test(password),
      hasLowerCase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecialChar: /[^A-Za-z0-9]/.test(password),
    });
  }, [passwordForm.newPassword]);

  useEffect(() => {
    fetchSecurityData();
  }, []);

  const fetchSecurityData = async () => {
    try {
      // Fetch recent logs
      const logsResponse = await fetch('/api/admin/security-logs?type=recent&limit=20', {
        credentials: 'include',
      });

      if (logsResponse.ok) {
        const logsData = await logsResponse.json();
        setLogs(logsData.data || []);
      }

      // Fetch stats
      const statsResponse = await fetch('/api/admin/security-logs?type=stats&days=7', {
        credentials: 'include',
      });

      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData.data);
      }
    } catch (error) {
      console.error('Failed to fetch security data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    if (!Object.values(passwordStrength).every(Boolean)) {
      setPasswordError('Password does not meet all requirements');
      return;
    }

    setIsChangingPassword(true);

    try {
      const response = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
          confirmPassword: passwordForm.confirmPassword,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setPasswordSuccess('Password changed successfully!');
        setPasswordForm({
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
        setTimeout(() => {
          setShowChangePassword(false);
          setPasswordSuccess('');
        }, 2000);
        
        // Refresh security logs
        fetchSecurityData();
      } else {
        setPasswordError(data.error?.message || 'Failed to change password');
      }
    } catch (error) {
      setPasswordError('An unexpected error occurred');
    } finally {
      setIsChangingPassword(false);
    }
  };

  const getEventIcon = (eventType: string, success: boolean) => {
    if (!success) return <XCircle className="text-red-500" size={20} />;
    
    switch (eventType) {
      case 'login':
        return <CheckCircle className="text-green-500" size={20} />;
      case 'logout':
        return <Activity className="text-blue-500" size={20} />;
      case 'password_change':
        return <Key className="text-purple-500" size={20} />;
      case 'failed_login':
        return <XCircle className="text-red-500" size={20} />;
      case 'suspicious_activity':
        return <AlertTriangle className="text-orange-500" size={20} />;
      default:
        return <Activity className="text-gray-500" size={20} />;
    }
  };

  const getEventLabel = (eventType: string) => {
    return eventType.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin mx-auto mb-4" />
          <Typography variant="body" className="text-foreground/60">
            Loading security data...
          </Typography>
        </div>
      </div>
    );
  }

  const allRequirementsMet = Object.values(passwordStrength).every(Boolean);

  return (
    <div className="min-h-screen bg-[#fafaf9]">
      <div className="fixed inset-0 bg-[#fafaf9] z-0" />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="bg-background border-b border-accent/10 sticky top-0 z-20 shadow-sm">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/admin/dashboard")}
              >
                ← Dashboard
              </Button>
              
              <Button
                variant="secondary"
                size="sm"
                onClick={async () => {
                  await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
                  router.push("/admin/login");
                }}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 py-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Page Title */}
            <motion.div variants={scrollReveal}>
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                  <Shield className="text-accent" size={24} />
                </div>
                <div>
                  <Typography variant="heading" className="text-foreground text-3xl">
                    Security Center
                  </Typography>
                  <Typography variant="body" className="text-foreground/60 mt-1">
                    Manage your account security and monitor activity
                  </Typography>
                </div>
              </div>
            </motion.div>

            {/* Security Stats */}
            {stats && (
              <motion.div variants={scrollReveal}>
                <Typography variant="subheading" className="text-foreground mb-4">
                  Security Overview (Last 7 Days)
                </Typography>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="p-6 bg-background border-accent/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <Typography variant="body" className="text-foreground/70 text-sm">
                          Total Events
                        </Typography>
                        <Typography variant="heading" className="text-2xl font-bold text-foreground mt-1">
                          {stats.totalEvents}
                        </Typography>
                      </div>
                      <Activity className="text-accent" size={32} />
                    </div>
                  </Card>

                  <Card className="p-6 bg-background border-accent/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <Typography variant="body" className="text-foreground/70 text-sm">
                          Successful Logins
                        </Typography>
                        <Typography variant="heading" className="text-2xl font-bold text-green-600 mt-1">
                          {stats.successfulLogins}
                        </Typography>
                      </div>
                      <CheckCircle className="text-green-500" size={32} />
                    </div>
                  </Card>

                  <Card className="p-6 bg-background border-accent/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <Typography variant="body" className="text-foreground/70 text-sm">
                          Failed Logins
                        </Typography>
                        <Typography variant="heading" className="text-2xl font-bold text-red-600 mt-1">
                          {stats.failedLogins}
                        </Typography>
                      </div>
                      <XCircle className="text-red-500" size={32} />
                    </div>
                  </Card>

                  <Card className="p-6 bg-background border-accent/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <Typography variant="body" className="text-foreground/70 text-sm">
                          Password Changes
                        </Typography>
                        <Typography variant="heading" className="text-2xl font-bold text-purple-600 mt-1">
                          {stats.passwordChanges}
                        </Typography>
                      </div>
                      <Key className="text-purple-500" size={32} />
                    </div>
                  </Card>
                </div>
              </motion.div>
            )}

            {/* Change Password Section */}
            <motion.div variants={scrollReveal}>
              <Card className="p-6 bg-background border-accent/20">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                      <Key className="text-accent" size={24} />
                    </div>
                    <div>
                      <Typography variant="subheading" className="text-foreground">
                        Change Password
                      </Typography>
                      <Typography variant="body" className="text-foreground/70 text-sm">
                        Update your account password
                      </Typography>
                    </div>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setShowChangePassword(!showChangePassword)}
                  >
                    {showChangePassword ? 'Cancel' : 'Change Password'}
                  </Button>
                </div>

                {showChangePassword && (
                  <form onSubmit={handleChangePassword} className="space-y-4 mt-6 pt-6 border-t border-accent/10">
                    {passwordError && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <Typography variant="body" className="text-red-600 text-sm">
                          {passwordError}
                        </Typography>
                      </div>
                    )}

                    {passwordSuccess && (
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <Typography variant="body" className="text-green-600 text-sm">
                          {passwordSuccess}
                        </Typography>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-foreground/80 mb-2">
                        Current Password
                      </label>
                      <input
                        type="password"
                        value={passwordForm.currentPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-accent/30 rounded-lg bg-background/50 text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50"
                        placeholder="Enter current password"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground/80 mb-2">
                        New Password
                      </label>
                      <input
                        type="password"
                        value={passwordForm.newPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-accent/30 rounded-lg bg-background/50 text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50"
                        placeholder="Enter new password"
                      />
                    </div>

                    {passwordForm.newPassword && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-foreground/70">Password Requirements:</p>
                        <ul className="space-y-1">
                          {[
                            { key: 'hasMinLength', label: 'At least 8 characters' },
                            { key: 'hasUpperCase', label: 'One uppercase letter' },
                            { key: 'hasLowerCase', label: 'One lowercase letter' },
                            { key: 'hasNumber', label: 'One number' },
                            { key: 'hasSpecialChar', label: 'One special character' },
                          ].map(({ key, label }) => (
                            <li key={key} className="flex items-center text-sm">
                              {passwordStrength[key as keyof typeof passwordStrength] ? (
                                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                              ) : (
                                <XCircle className="h-4 w-4 text-gray-300 mr-2" />
                              )}
                              <span className={passwordStrength[key as keyof typeof passwordStrength] ? 'text-green-700' : 'text-foreground/50'}>
                                {label}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-foreground/80 mb-2">
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        value={passwordForm.confirmPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                        required
                        className="w-full px-4 py-3 border border-accent/30 rounded-lg bg-background/50 text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50"
                        placeholder="Confirm new password"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isChangingPassword || !allRequirementsMet}
                      className="w-full px-4 py-3 text-white bg-accent hover:bg-accent/90 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isChangingPassword ? 'Changing Password...' : 'Change Password'}
                    </button>
                  </form>
                )}
              </Card>
            </motion.div>

            {/* Security Logs */}
            <motion.div variants={scrollReveal}>
              <Typography variant="subheading" className="text-foreground mb-4">
                Recent Activity
              </Typography>
              <Card className="p-6 bg-background border-accent/20">
                <div className="space-y-4">
                  {logs.length > 0 ? (
                    logs.map((log) => (
                      <div
                        key={log._id}
                        className="flex items-start gap-4 p-4 bg-surface/30 rounded-lg hover:bg-surface/50 transition-colors"
                      >
                        <div className="flex-shrink-0 mt-1">
                          {getEventIcon(log.eventType, log.success)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <Typography variant="body" className="text-foreground font-medium">
                              {getEventLabel(log.eventType)}
                            </Typography>
                            <div className="flex items-center gap-2 text-foreground/60 text-xs">
                              <Clock size={14} />
                              {formatDate(log.createdAt)}
                            </div>
                          </div>
                          {log.details && (
                            <Typography variant="body" className="text-foreground/70 text-sm mt-1">
                              {log.details}
                            </Typography>
                          )}
                          {log.ipAddress && (
                            <Typography variant="body" className="text-foreground/50 text-xs mt-1">
                              IP: {log.ipAddress}
                            </Typography>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <Activity className="mx-auto text-foreground/30 mb-4" size={48} />
                      <Typography variant="body" className="text-foreground/60">
                        No security events recorded yet
                      </Typography>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>

            {/* Security Tips */}
            <motion.div variants={scrollReveal}>
              <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                <div className="flex items-start gap-4">
                  <Shield className="text-blue-600 flex-shrink-0" size={24} />
                  <div>
                    <Typography variant="subheading" className="text-gray-900 mb-2">
                      Security Best Practices
                    </Typography>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li>• Use a strong, unique password for your admin account</li>
                      <li>• Change your password regularly (every 90 days recommended)</li>
                      <li>• Never share your password with anyone</li>
                      <li>• Always log out when using shared computers</li>
                      <li>• Monitor your security logs for suspicious activity</li>
                      <li>• Keep your recovery email up to date</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
