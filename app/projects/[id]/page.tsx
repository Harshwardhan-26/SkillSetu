'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockProjects } from '@/lib/mock-data';
import { ArrowLeft, Clock, BarChart3, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ProjectDetailPage() {
  const params = useParams();
  const project = mockProjects.find(p => p.id === params.id);

  if (!project) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-foreground">Project not found</h1>
      </div>
    );
  }

  const statusIcon = project.status === 'Completed' ? (
    <CheckCircle2 className="w-6 h-6 text-green-500" />
  ) : project.status === 'In Progress' ? (
    <BarChart3 className="w-6 h-6 text-blue-500" />
  ) : (
    <AlertCircle className="w-6 h-6 text-amber-500" />
  );

  return (
    <div className="p-6 space-y-6">
      {/* Back Button */}
      <Link href="/projects">
        <Button variant="outline" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Button>
      </Link>

      {/* Project Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="flex items-start gap-3 mb-3">
            {statusIcon}
            <div>
              <h1 className="text-4xl font-bold text-foreground">{project.title}</h1>
              <p className="text-muted-foreground mt-1">{project.category} • {project.difficulty}</p>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground mb-6 mt-4">{project.description}</p>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div>
              <p className="text-sm text-muted-foreground">Estimated Time</p>
              <p className="text-2xl font-bold text-foreground">{project.estimatedHours}h</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Difficulty</p>
              <p className={`text-2xl font-bold ${
                project.difficulty === 'Beginner' ? 'text-green-600' :
                project.difficulty === 'Intermediate' ? 'text-blue-600' :
                'text-red-600'
              }`}>{project.difficulty}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Due Date</p>
              <p className="text-2xl font-bold text-foreground">{new Date(project.dueDate).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Link href={`/projects/${project.id}/workspace`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                {project.status === 'Completed' ? 'Review Project' : 'Open Workspace'}
              </Button>
            </Link>
            <Button variant="outline">Save Project</Button>
          </div>
        </div>

        <div>
          <div className="relative h-60 rounded-lg overflow-hidden">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Project Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Completion Status</span>
              <span className="font-bold text-primary">{project.progress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skills */}
      <Card>
        <CardHeader>
          <CardTitle>Required Skills</CardTitle>
          <CardDescription>Technologies you'll use in this project</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {project.skills.map((skill) => (
              <div 
                key={skill}
                className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium"
              >
                {skill}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Project Details */}
      <Card>
        <CardHeader>
          <CardTitle>Project Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold text-foreground mb-2">What You'll Build</h4>
            <p className="text-muted-foreground">{project.description}</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Learning Outcomes</h4>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Master {project.skills[0]} fundamentals and best practices</li>
              <li>Implement real-world features and functionality</li>
              <li>Deploy and optimize your application</li>
              <li>Build a portfolio-worthy project</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Resources */}
      <Card>
        <CardHeader>
          <CardTitle>Resources</CardTitle>
          <CardDescription>Documentation and references</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {['Official Documentation', 'GitHub Starter Code', 'Video Tutorials', 'Community Forum'].map((resource) => (
              <div key={resource} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
                <span className="text-foreground">{resource}</span>
                <span className="text-primary">→</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
