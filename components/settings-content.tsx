'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockUser } from '@/lib/mock-data';
import { Bell, Lock, Palette, LogOut, Check } from 'lucide-react';
import Image from 'next/image';

export function SettingsContent() {
  const [theme, setTheme] = useState('System');
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);

  const handleSaveChanges = () => {
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences.</p>
      </div>

      {/* Save Success Message */}
      {showSaveSuccess && (
        <div className="flex items-center gap-3 p-4 bg-primary/10 border border-primary/20 rounded-lg">
          <Check className="w-5 h-5 text-primary flex-shrink-0" />
          <p className="text-sm font-medium text-primary">Changes saved successfully!</p>
        </div>
      )}

      {/* Profile Section */}
      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>Update your profile details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-lg overflow-hidden">
              <Image
                src={mockUser.avatar}
                alt={mockUser.name}
                width={80}
                height={80}
                className="w-full h-full"
              />
            </div>
            <div>
              <Button variant="outline">Change Avatar</Button>
              <p className="text-xs text-muted-foreground mt-2">JPG, PNG or GIF (Max 5MB)</p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Full Name</label>
                <Input defaultValue={mockUser.name} />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Email</label>
                <Input defaultValue={mockUser.email} type="email" />
              </div>
            </div>
          </div>

          <Button 
            onClick={handleSaveChanges}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Save Changes
          </Button>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
          </CardTitle>
          <CardDescription>Choose how you receive notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: 'Course Updates', description: 'New lessons and course announcements' },
            { label: 'Mentorship Reminders', description: 'Upcoming mentorship sessions' },
            { label: 'Achievement Badges', description: 'When you earn new achievements' },
            { label: 'Leaderboard Changes', description: 'When your ranking changes' },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium text-foreground">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 rounded border-border cursor-pointer"
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Privacy & Security */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Privacy & Security
          </CardTitle>
          <CardDescription>Manage your account security</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 rounded-lg bg-muted/50">
            <p className="font-medium text-foreground mb-1">Password</p>
            <p className="text-sm text-muted-foreground mb-3">Last changed 3 months ago</p>
            <Button variant="outline">Change Password</Button>
          </div>

          <div className="p-4 rounded-lg bg-muted/50">
            <p className="font-medium text-foreground mb-1">Two-Factor Authentication</p>
            <p className="text-sm text-muted-foreground mb-3">Secure your account with 2FA</p>
            <Button variant="outline">Enable 2FA</Button>
          </div>

          <div className="p-4 rounded-lg bg-muted/50">
            <p className="font-medium text-foreground mb-1">Active Sessions</p>
            <p className="text-sm text-muted-foreground mb-3">1 active session</p>
            <Button variant="outline">View All Sessions</Button>
          </div>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Appearance
          </CardTitle>
          <CardDescription>Customize how SkillSetu looks</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium text-foreground mb-3">Theme</p>
            <div className="grid grid-cols-3 gap-3">
              {['Light', 'Dark', 'System'].map((themeOption) => (
                <button
                  key={themeOption}
                  onClick={() => handleThemeChange(themeOption)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    theme === themeOption
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  {themeOption}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3">Current theme: <span className="font-semibold">{theme}</span></p>
          </div>
        </CardContent>
      </Card>

      {/* Logout */}
      <Card className="border-l-4 border-l-destructive">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <LogOut className="w-5 h-5" />
            Logout
          </CardTitle>
          <CardDescription>Sign out from your account</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive">Logout</Button>
        </CardContent>
      </Card>
    </div>
  );
}
