'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  BookOpen,
  Code2,
  CheckCircle2,
  Trophy,
  FileText,
  Users,
  Settings,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: BarChart3, label: 'Dashboard', href: '/' },
  { icon: BookOpen, label: 'Topics', href: '/topics' },
  { icon: Code2, label: 'Projects', href: '/projects' },
  { icon: CheckCircle2, label: 'Assessments', href: '/assessments' },
  { icon: Trophy, label: 'Leaderboard', href: '/leaderboard' },
  { icon: FileText, label: 'Syllabus', href: '/syllabus' },
  { icon: Users, label: 'Mentorship', href: '/mentorship' },
  { icon: Zap, label: 'Pricing', href: '/pricing' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-64 bg-sidebar border-r border-sidebar-border flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sidebar-foreground">SkillSetu</span>
            <span className="text-xs text-sidebar-foreground/60">Learn & Grow</span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-sidebar-foreground',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground font-semibold'
                  : 'hover:bg-sidebar-accent/50'
              )}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <Link href="/pricing" className="block">
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg p-4 hover:from-primary/20 hover:to-secondary/20 transition-colors">
            <p className="text-sm font-semibold text-sidebar-foreground mb-2">Premium Access</p>
            <p className="text-xs text-sidebar-foreground/70 mb-3">Unlock all features and mentorship</p>
            <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
              Upgrade
            </button>
          </div>
        </Link>
      </div>
    </aside>
  );
}
