"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Typography, Button, Card, Icon } from "@/components/ui";
import { scrollReveal, staggerContainer } from "@/lib/animations";
import { base64UrlDecode } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface AdminStats {
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  totalProjects: number;
  liveProjects: number;
  devProjects: number;
}

interface RecentActivity {
  icon: string;
  message: string;
  timeAgo: string;
  type: string;
}

interface DashboardData {
  totalUsers: number;
  contentStats: AdminStats;
  recentActivities: RecentActivity[];
  systemStatus: Record<string, any>;
}

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    totalUsers: 0,
    contentStats: {
      totalPosts: 0,
      publishedPosts: 0,
      draftPosts: 0,
      totalProjects: 0,
      liveProjects: 0,
      devProjects: 0
    },
    recentActivities: [],
    systemStatus: {}
  });
  const router = useRouter();

  useEffect(() => {
    const fetchDashboardData = async () => {
      // Force solid background on body
      document.body.style.background = '#fafaf9';
      document.body.style.backgroundImage = 'none';
      document.documentElement.style.background = '#fafaf9';
      document.documentElement.style.backgroundImage = 'none';

      console.log('[DASHBOARD] Starting authentication check');
      // Since we now use httpOnly cookies, we need to verify with server
      // The middleware already checked the cookie, so we just need to confirm we're authenticated

      try {
        console.log('[DASHBOARD] Verifying authentication with server');
        const verifyResponse = await fetch('/api/admin/verify', {
          method: 'GET',
          credentials: 'include', // Include cookies
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log('[DASHBOARD] Verify response status:', verifyResponse.status);
        if (!verifyResponse.ok) {
          console.log('[DASHBOARD] Server verification failed, redirecting to login');
          router.push("/admin/login");
          return;
        }

        const verifyData = await verifyResponse.json();
        console.log('[DASHBOARD] Server verification successful for user:', verifyData.user?.email);
        setIsAuthenticated(true);

        // Fetch dashboard data from API (using cookies now)
        console.log('[DASHBOARD] Fetching dashboard data from API');
        const response = await fetch('/api/admin/dashboard', {
          method: 'GET',
          credentials: 'include', // Include cookies
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log('[DASHBOARD] Dashboard API response status:', response.status);
        console.log('[DASHBOARD] Dashboard API response headers:', Object.fromEntries(response.headers.entries()));

        if (response.ok) {
          const data = await response.json();
          console.log('[DASHBOARD] Dashboard data received:', data);
          setDashboardData(data);
        } else {
          const errorText = await response.text();
          console.error('[DASHBOARD] Failed to fetch dashboard data - Status:', response.status, 'Response:', errorText);
          // Set default empty data on error
          setDashboardData({
            totalUsers: 0,
            contentStats: {
              totalPosts: 0,
              publishedPosts: 0,
              draftPosts: 0,
              totalProjects: 0,
              liveProjects: 0,
              devProjects: 0
            },
            recentActivities: [],
            systemStatus: {}
          });
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Set default empty data on error
        setDashboardData({
          totalUsers: 0,
          contentStats: {
            totalPosts: 0,
            publishedPosts: 0,
            draftPosts: 0,
            totalProjects: 0,
            liveProjects: 0,
            devProjects: 0
          },
          recentActivities: [],
          systemStatus: {}
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();

    // Cleanup
    return () => {
      document.body.style.background = '';
      document.body.style.backgroundImage = '';
      document.documentElement.style.background = '';
      document.documentElement.style.backgroundImage = '';
    };
  }, [router]);

  const handleLogout = async () => {
    try {
      // Call logout API to clear server-side cookie
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });
    } catch (error) {
      console.error('[DASHBOARD] Logout API error:', error);
    }
    router.push("/admin/login");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin mx-auto mb-4" />
          <Typography variant="body" className="text-foreground/60">
            Loading dashboard...
          </Typography>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const statCards = [
    {
      title: "Total Blog Posts",
      value: dashboardData.contentStats.totalPosts,
      subtitle: `${dashboardData.contentStats.publishedPosts} published, ${dashboardData.contentStats.draftPosts} drafts`,
      color: "bg-rose-taupe",
      icon: "blog"
    },
    {
      title: "Total Projects",
      value: dashboardData.contentStats.totalProjects,
      subtitle: `${dashboardData.contentStats.liveProjects} live, ${dashboardData.contentStats.devProjects} in development`,
      color: "bg-walnut",
      icon: "projects"
    },
    {
      title: "Published Content",
      value: dashboardData.contentStats.publishedPosts,
      subtitle: "Live blog posts",
      color: "bg-[#B68D40]",
      icon: "published"
    },
    {
      title: "Active Projects",
      value: dashboardData.contentStats.liveProjects + dashboardData.contentStats.devProjects,
      subtitle: "Live + Development",
      color: "bg-[#7C9086]",
      icon: "live"
    },
    {
      title: "Total Users",
      value: dashboardData.totalUsers,
      subtitle: "Active users",
      color: "bg-rose-taupe",
      icon: "users"
    }
  ];

  const quickActions = [
    {
      title: "Manage Blog Posts",
      description: "Create, edit, and publish blog posts",
      action: "View Posts",
      href: "/admin/blog",
      icon: "blog"
    },
    {
      title: "Manage Projects",
      description: "Update project information and status", 
      action: "View Projects",
      href: "/admin/projects",
      icon: "projects"
    },
    {
      title: "Security Center",
      description: "Change password and monitor security",
      action: "View Security",
      href: "/admin/security",
      icon: "security"
    },
    {
      title: "Site Analytics",
      description: "View portfolio performance metrics",
      action: "View Analytics", 
      href: "/admin/analytics",
      icon: "analytics"
    },
    {
      title: "Site Settings",
      description: "Configure portfolio settings",
      action: "Settings",
      href: "/admin/settings",
      icon: "settings"
    },
    {
      title: "Manage Messages",
      description: "View and respond to contact form submissions",
      action: "View Messages",
      href: "/admin/messages",
      icon: "messages"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fafaf9]" style={{ background: '#fafaf9' }}>
      {/* Solid background overlay to prevent any background images from showing */}
      <div className="fixed inset-0 bg-[#fafaf9] z-0" style={{ background: '#fafaf9', backgroundImage: 'none' }} />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="bg-background border-b border-accent/10 sticky top-0 z-20 shadow-sm">
          <div className="container mx-auto px-4 sm:px-6 py-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <Typography variant="heading" className="text-foreground text-xl sm:text-2xl">
                  Admin Dashboard
                </Typography>
                <Typography variant="body" className="text-foreground/60 text-sm">
                  Welcome back, Admin
                </Typography>
              </div>
              
              <div className="flex items-center gap-2 sm:gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.push("/")}
                  className="text-xs sm:text-sm"
                >
                  View Portfolio
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleLogout}
                  className="text-xs sm:text-sm"
                >
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 sm:px-6 py-12">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Stats Grid */}
            <motion.div variants={scrollReveal}>
              <Typography variant="subheading" className="text-foreground mb-6">
                Overview
              </Typography>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 items-stretch">
                {statCards.map((stat, index) => (
                  <motion.div
                    key={stat.title}
                    variants={scrollReveal}
                    transition={{ delay: index * 0.1 }}
                    className="h-full"
                  >
                    <Card className="h-full p-4 sm:p-6 bg-background border-accent/40 hover:border-accent/60 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-2 flex-1">
                          <Typography variant="body" className="text-foreground/80 text-sm font-semibold">
                            {stat.title}
                          </Typography>
                          <Typography variant="heading" className="text-2xl sm:text-3xl font-bold text-foreground">
                            {stat.value}
                          </Typography>
                          <Typography variant="body" className="text-foreground/60 text-xs leading-relaxed">
                            {stat.subtitle}
                          </Typography>
                        </div>
                        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${stat.color} flex items-center justify-center shadow-sm flex-shrink-0`}>
                          <Icon name={stat.icon} size="lg" className="text-white" />
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={scrollReveal}>
              <Typography variant="subheading" className="text-foreground mb-6">
                Quick Actions
              </Typography>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {quickActions.map((action, index) => (
                  <motion.div
                    key={action.title}
                    variants={scrollReveal}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-6 bg-background border-accent/30 hover:border-accent/50 transition-all duration-300 group cursor-pointer shadow-sm hover:shadow-md">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                          <Icon name={action.icon} size="lg" />
                        </div>
                        
                        <div className="flex-1 space-y-2">
                          <Typography variant="body" className="font-semibold text-foreground group-hover:text-accent transition-colors">
                            {action.title}
                          </Typography>
                          <Typography variant="body" className="text-foreground/70 text-sm">
                            {action.description}
                          </Typography>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="mt-3"
                            onClick={() => router.push(action.href)}
                          >
                            {action.action} →
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div variants={scrollReveal}>
              <Typography variant="subheading" className="text-foreground mb-6">
                Recent Activity
              </Typography>

              <Card className="p-6 bg-background border-accent/30 shadow-sm">
                <div className="space-y-4">
                  {dashboardData.recentActivities.length > 0 ? (
                    dashboardData.recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-surface/30 rounded-lg">
                        <span className="text-lg">{activity.icon}</span>
                        <div className="flex-1">
                          <Typography variant="body" className="text-foreground text-sm">
                            {activity.message}
                          </Typography>
                          <Typography variant="body" className="text-foreground/60 text-xs">
                            {activity.timeAgo}
                          </Typography>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <Typography variant="body" className="text-foreground/60">
                        No recent activity to display
                      </Typography>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}