import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockNotifications } from '@/lib/mock-data';
import { Bell, Trophy, Users, CheckCircle2, TrendingUp, Flame } from 'lucide-react';
import Link from 'next/link';

const iconMap = {
  'Trophy': Trophy,
  'Users': Users,
  'CheckCircle2': CheckCircle2,
  'TrendingUp': TrendingUp,
  'Flame': Flame,
};

export default function NotificationsPage() {
  const groupedNotifications = {
    unread: mockNotifications.filter(n => !n.read),
    read: mockNotifications.filter(n => n.read),
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
        <p className="text-muted-foreground mt-2">Stay updated with your learning progress and updates</p>
      </div>

      {groupedNotifications.unread.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Unread</h2>
          {groupedNotifications.unread.map((notification) => {
            const IconComponent = iconMap[notification.icon as keyof typeof iconMap] || Bell;
            return (
              <Card key={notification.id} className="bg-muted/25 border-muted">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-primary/10">
                      <IconComponent className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{notification.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {Math.floor((Date.now() - notification.timestamp.getTime()) / 60000)} minutes ago
                      </p>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {groupedNotifications.read.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Earlier</h2>
          {groupedNotifications.read.map((notification) => {
            const IconComponent = iconMap[notification.icon as keyof typeof iconMap] || Bell;
            return (
              <Card key={notification.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-muted">
                      <IconComponent className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{notification.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {Math.floor((Date.now() - notification.timestamp.getTime()) / 60000)} minutes ago
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <div className="pt-4">
        <Link href="/">
          <Button variant="outline">Back to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
