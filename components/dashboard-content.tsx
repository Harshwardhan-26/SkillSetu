'use client';

import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockUser, mockDashboardStats, mockTopics, mockProjects } from '@/lib/mock-data';
import { Flame, BookOpen, Award, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { HotTopics } from './hot-topics';

const weeklyData = [
  { day: 'Mon', hours: 2, points: 120 },
  { day: 'Tue', hours: 3, points: 180 },
  { day: 'Wed', hours: 1.5, points: 90 },
  { day: 'Thu', hours: 4, points: 240 },
  { day: 'Fri', hours: 2.5, points: 150 },
  { day: 'Sat', hours: 3, points: 180 },
  { day: 'Sun', hours: 1, points: 60 },
];

const skillsData = [
  { name: 'Web Dev', value: 25 },
  { name: 'Python', value: 18 },
  { name: 'Data Science', value: 15 },
  { name: 'Others', value: 42 },
];

const skillsRadarData = [
  { name: 'JavaScript', value: 85 },
  { name: 'React', value: 78 },
  { name: 'Python', value: 72 },
  { name: 'SQL', value: 80 },
  { name: 'System Design', value: 65 },
];

const COLORS = ['#7c3aed', '#6d28d9', '#5b21b6', '#c4b5fd'];

export function DashboardContent() {

  const [heatmapData, setHeatmapData] = useState<number[][]>([]);

useEffect(() => {
  const data = Array.from({ length: 52 }, () =>
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
  );
  setHeatmapData(data);
}, []);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Welcome back, {mockUser.name}!</h1>
        <p className="text-muted-foreground mt-1">Here's your learning overview for this month.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
              Total Hours
              <TrendingUp className="w-4 h-4" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{mockDashboardStats.totalHours}</div>
            <p className="text-xs text-muted-foreground mt-1">+12 hours this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
              Current Streak
              <Flame className="w-4 h-4 text-orange-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{mockUser.streak} days</div>
            <p className="text-xs text-muted-foreground mt-1">Keep it up!</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
              Courses
              <BookOpen className="w-4 h-4" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{mockDashboardStats.coursesCompleted}</div>
            <p className="text-xs text-muted-foreground mt-1">Completed • +{mockDashboardStats.coursesInProgress} in progress</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
              Points
              <Award className="w-4 h-4" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{mockUser.points}</div>
            <p className="text-xs text-muted-foreground mt-1">+{mockDashboardStats.weeklyPoints} this week</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>Your learning hours and points earned</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="hours" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="points" fill="var(--chart-2)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Skills Proficiency</CardTitle>
            <CardDescription>Your skill levels</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={skillsRadarData}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="name" stroke="var(--muted-foreground)" />
                <PolarRadiusAxis stroke="var(--muted-foreground)" />
                <Radar name="Proficiency Level" dataKey="value" stroke="var(--chart-1)" fill="var(--chart-1)" fillOpacity={0.6}/>
                <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px' }}/>
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Contribution Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle>Contribution Activity</CardTitle>
          <CardDescription>Your learning activity over the last 52 weeks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="flex gap-1 min-w-max p-4">
              {heatmapData.length > 0 &&
                heatmapData.map((weekData, week) => (
                <div key={week} className="flex flex-col gap-1">
                  {weekData.map((count, day) => {

                    const bgColor =
                      count === 0 ? 'bg-muted' :
                      count === 1 ? 'bg-primary/25' :
                      count === 2 ? 'bg-primary/50' :
                      count === 3 ? 'bg-primary/75' :
                      'bg-primary';

                    return (
                      <div
                        key={day}
                        className={`w-3 h-3 rounded-sm ${bgColor}`}
                        title={`${count} activities`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4 text-sm">
            <span className="text-muted-foreground">Less</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-sm bg-muted" />
              <div className="w-3 h-3 rounded-sm bg-primary/25" />
              <div className="w-3 h-3 rounded-sm bg-primary/50" />
              <div className="w-3 h-3 rounded-sm bg-primary/75" />
              <div className="w-3 h-3 rounded-sm bg-primary" />
            </div>
            <span className="text-muted-foreground">More</span>
          </div>
        </CardContent>
      </Card>

      {/* Hot Topics */}
      <HotTopics />

      {/* Continue Learning & Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <Card>
          <CardHeader>
            <CardTitle>Continue Learning</CardTitle>
            <CardDescription>Pick up where you left off</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockTopics.slice(0,3).map((topic)=>(
                <div key={topic.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{topic.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-background rounded-full h-2">
                        <div className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full" style={{ width: `${topic.progress}%` }}/>
                      </div>
                      <span className="text-xs text-muted-foreground">{topic.progress}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/topics">
              <Button variant="outline" className="w-full mt-4">View All Courses</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Projects</CardTitle>
            <CardDescription>Your ongoing work</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockProjects.filter(p=>p.status==='In Progress').slice(0,3).map((project)=>(
                <div key={project.id} className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-foreground text-sm">{project.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{project.estimatedHours}h • {project.difficulty}</p>
                    </div>
                    <span className="text-xs font-semibold text-primary">{project.progress}%</span>
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex-1 bg-background rounded-full h-2">
                      <div className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full" style={{ width: `${project.progress}%` }}/>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/projects">
              <Button variant="outline" className="w-full mt-4">View All Projects</Button>
            </Link>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}