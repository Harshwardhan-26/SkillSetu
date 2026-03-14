'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bell, Search, Menu, X } from 'lucide-react';
import { mockUser, mockNotifications } from '@/lib/mock-data';
import { Input } from '@/components/ui/input';
import Image from 'next/image';

export function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = mockNotifications.filter(n => !n.read).length;

  return (
    <header className="border-b border-border bg-card">
      <div className="h-16 px-6 flex items-center justify-between">
        {/* Left side - Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search courses, projects..."
              className="pl-10 bg-muted/50 border-border"
            />
          </div>
        </div>

        {/* Right side - Notifications and User */}
        <div className="flex items-center gap-4 ml-4">
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-muted rounded-lg transition-colors relative"
            >
              <Bell className="w-5 h-5 text-foreground" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-96 bg-card border border-border rounded-lg shadow-lg z-50">
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <h3 className="font-semibold text-foreground">Notifications</h3>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="p-1 hover:bg-muted rounded transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="max-h-96 overflow-y-auto">
                  {mockNotifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`px-4 py-3 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors ${
                        !notification.read ? 'bg-muted/25' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${!notification.read ? 'bg-primary' : 'bg-transparent'}`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-foreground truncate">{notification.title}</p>
                          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{notification.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {Math.floor((Date.now() - notification.timestamp.getTime()) / 60000)} minutes ago
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Link 
                  href="/notifications"
                  className="block px-4 py-3 text-center text-sm text-primary font-semibold hover:bg-muted transition-colors border-t border-border"
                  onClick={() => setShowNotifications(false)}
                >
                  View All Notifications
                </Link>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-4 border-l border-border">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-foreground">{mockUser.name}</p>
              <p className="text-xs text-muted-foreground">Level {mockUser.level}</p>
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <Image
                src={mockUser.avatar}
                alt={mockUser.name}
                width={40}
                height={40}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
