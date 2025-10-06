'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const stats = [
  { title: 'Total Projects', value: '12', change: '+2 this month' },
  { title: 'Active Users', value: '1,234', change: '+15% from last month' },
  { title: 'API Calls', value: '45.2K', change: '+8% from last week' },
  { title: 'Uptime', value: '99.9%', change: 'Last 30 days' },
];

const recentActivity = [
  { action: 'New user registered', time: '2 minutes ago', status: 'success' },
  { action: 'API deployment completed', time: '15 minutes ago', status: 'success' },
  { action: 'Database backup created', time: '1 hour ago', status: 'success' },
  { action: 'Security scan completed', time: '3 hours ago', status: 'warning' },
];

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s what&apos;s happening today.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="pb-2">
              <CardDescription>{stat.title}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest events from your application</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge variant={activity.status === 'success' ? 'default' : 'secondary'}>
                    {activity.status}
                  </Badge>
                  <span className="text-sm">{activity.action}</span>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
