'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function DashboardPage() {
  const [systemStats] = useState({
    totalAssets: 1247,
    availableAssets: 892,
    assignedAssets: 298,
    inRepairAssets: 57,
    totalTickets: 156,
    openTickets: 23,
    p1Tickets: 3,
    resolvedTickets: 133,
    totalValue: 284759245, // €2.847M in cents
    monthlyDepreciation: 1874233, // €18.7K in cents
    slaCompliance: 89.2,
  });

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-EU', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(cents / 100);
  };

  const recentActivities = [
    {
      id: 1,
      user: 'Sarah Wilson',
      action: 'assigned MacBook Pro #LT-2024-001',
      timestamp: '2 minutes ago',
      type: 'assignment'
    },
    {
      id: 2,
      user: 'System',
      action: 'generated DHL return label #DHL123456',
      timestamp: '15 minutes ago', 
      type: 'shipping'
    },
    {
      id: 3,
      user: 'Mike Johnson',
      action: 'resolved P2 ticket #T-2024-098',
      timestamp: '1 hour ago',
      type: 'resolution'
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="h-8 w-8 bg-primary rounded-lg"></div>
                <span className="text-xl font-bold">AssetHub</span>
              </Link>
              
              <nav className="flex space-x-6">
                <Link href="/dashboard" className="text-primary font-medium">Dashboard</Link>
                <Link href="/dashboard/assets" className="text-muted-foreground hover:text-foreground">Assets</Link>
                <Link href="/dashboard/tickets" className="text-muted-foreground hover:text-foreground">Tickets</Link>
                <Link href="/dashboard/finance" className="text-muted-foreground hover:text-foreground">Finance</Link>
              </nav>
            </div>

            <div className="text-sm">
              <span className="font-medium">System Admin</span>
              <span className="text-muted-foreground ml-2">IT_ADMIN</span>
            </div>
          </div>
        </div>
      </header>

      {/* P1 Critical Alert */}
      {systemStats.p1Tickets > 0 && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 m-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="mr-3">🚨</div>
              <div>
                <h3 className="font-bold text-red-800">Critical P1 Alerts</h3>
                <p className="text-red-700">{systemStats.p1Tickets} tickets require immediate attention</p>
              </div>
            </div>
            <Link
              href="/dashboard/tickets?priority=P1"
              className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700"
            >
              View P1 Tickets
            </Link>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card rounded-xl p-6 border shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Total Assets</p>
                <p className="text-2xl font-bold">{systemStats.totalAssets.toLocaleString()}</p>
                <p className="text-xs text-green-600 mt-1">+12% this month</p>
              </div>
              <div className="text-2xl">💻</div>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Active Tickets</p>
                <p className="text-2xl font-bold">{systemStats.openTickets}</p>
                <p className="text-xs text-red-600 mt-1">{systemStats.p1Tickets} P1 critical</p>
              </div>
              <div className="text-2xl">🎫</div>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Portfolio Value</p>
                <p className="text-2xl font-bold">{formatCurrency(systemStats.totalValue)}</p>
                <p className="text-xs text-red-600 mt-1">-{formatCurrency(systemStats.monthlyDepreciation)}/mo</p>
              </div>
              <div className="text-2xl">💰</div>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">SLA Compliance</p>
                <p className="text-2xl font-bold">{systemStats.slaCompliance}%</p>
                <p className="text-xs text-green-600 mt-1">Above 85% target</p>
              </div>
              <div className="text-2xl">📊</div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-card rounded-xl p-6 border shadow-sm">
            <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50">
                  <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">
                      {activity.user.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-card rounded-xl p-6 border shadow-sm">
            <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                href="/dashboard/assets/scan"
                className="w-full bg-primary hover:opacity-90 text-primary-foreground font-medium py-3 px-4 rounded-lg text-center block transition-all"
              >
                📱 Scan QR Code
              </Link>
              <Link
                href="/dashboard/tickets/new"
                className="w-full border border-border text-foreground hover:bg-muted font-medium py-3 px-4 rounded-lg text-center block transition-all"
              >
                🎫 Create Ticket
              </Link>
              <Link
                href="/dashboard/assets/new"
                className="w-full border border-border text-foreground hover:bg-muted font-medium py-3 px-4 rounded-lg text-center block transition-all"
              >
                ➕ Add Asset
              </Link>
              <Link
                href="/dashboard/shipping"
                className="w-full border border-border text-foreground hover:bg-muted font-medium py-3 px-4 rounded-lg text-center block transition-all"
              >
                📦 Return Label
              </Link>
            </div>
          </div>
        </div>

        {/* Feature Modules */}
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link href="/dashboard/assets" className="bg-card rounded-xl p-6 border hover:shadow-md transition-all group">
            <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">💻</div>
            <h3 className="font-bold mb-2">Asset Management</h3>
            <p className="text-sm text-muted-foreground">Complete lifecycle tracking</p>
          </Link>

          <Link href="/dashboard/tickets" className="bg-card rounded-xl p-6 border hover:shadow-md transition-all group">
            <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">🎫</div>
            <h3 className="font-bold mb-2">Support Tickets</h3>
            <p className="text-sm text-muted-foreground">SLA-driven workflows</p>
          </Link>

          <Link href="/dashboard/finance" className="bg-card rounded-xl p-6 border hover:shadow-md transition-all group">
            <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">💰</div>
            <h3 className="font-bold mb-2">Financial Analytics</h3>
            <p className="text-sm text-muted-foreground">Depreciation tracking</p>
          </Link>

          <Link href="/dashboard/reports" className="bg-card rounded-xl p-6 border hover:shadow-md transition-all group">
            <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">📊</div>
            <h3 className="font-bold mb-2">Reports</h3>
            <p className="text-sm text-muted-foreground">Analytics and exports</p>
          </Link>
        </div>
      </main>
    </div>
  );
}