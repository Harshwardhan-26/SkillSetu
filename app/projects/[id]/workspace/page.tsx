'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockProjects } from '@/lib/mock-data';
import { ArrowLeft, FileText, MessageSquare, CheckCircle2, Code, GitBranch } from 'lucide-react';

export default function ProjectWorkspacePage() {
  const params = useParams();
  const project = mockProjects.find(p => p.id === params.id);

  if (!project) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-foreground">Project not found</h1>
      </div>
    );
  }

  const tasks = [
    { id: 1, title: 'Setup project structure', completed: true },
    { id: 2, title: 'Install dependencies', completed: true },
    { id: 3, title: 'Create basic components', completed: project.progress > 25 },
    { id: 4, title: 'Implement features', completed: project.progress > 50 },
    { id: 5, title: 'Add styling', completed: project.progress > 70 },
    { id: 6, title: 'Testing and debugging', completed: project.progress > 85 },
    { id: 7, title: 'Deployment', completed: project.progress === 100 },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Back Button */}
      <Link href={`/projects/${project.id}`}>
        <Button variant="outline" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Project Details
        </Button>
      </Link>

      {/* Workspace Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">{project.title} Workspace</h1>
        <p className="text-muted-foreground mt-2">Build your project step by step</p>
      </div>

      {/* Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Code Editor Placeholder */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Code Editor</CardTitle>
                  <CardDescription>Write and test your code</CardDescription>
                </div>
                <Code className="w-5 h-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-background border border-border rounded-lg p-6 font-mono text-sm text-muted-foreground min-h-96 flex items-center justify-center">
                <div className="text-center">
                  <p>// Your code editor would be integrated here</p>
                  <p className="mt-4">Start writing code to build {project.title}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start bg-primary text-primary-foreground hover:bg-primary/90">
                <GitBranch className="w-4 h-4 mr-2" />
                Clone Repository
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                View Instructions
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <MessageSquare className="w-4 h-4 mr-2" />
                Get Help
              </Button>
            </CardContent>
          </Card>

          {/* Checklist */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Checklist</CardTitle>
              <CardDescription>{tasks.filter(t => t.completed).length} / {tasks.length} tasks done</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="w-full bg-muted rounded-full h-2 mb-4">
                <div 
                  className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all"
                  style={{ width: `${(tasks.filter(t => t.completed).length / tasks.length) * 100}%` }}
                />
              </div>
              <div className="space-y-2">
                {tasks.map((task) => (
                  <label key={task.id} className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-muted/50">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      readOnly
                      className="w-4 h-4 rounded"
                    />
                    <span className={task.completed ? 'line-through text-muted-foreground' : 'text-foreground'}>{task.title}</span>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {['Documentation', 'API Reference', 'Examples', 'Troubleshooting'].map((resource) => (
                <a key={resource} href="#" className="block p-2 rounded text-sm text-primary hover:bg-primary/10 transition-colors">
                  {resource} →
                </a>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Notes Section */}
      <Card>
        <CardHeader>
          <CardTitle>Project Notes</CardTitle>
          <CardDescription>Keep track of your progress and ideas</CardDescription>
        </CardHeader>
        <CardContent>
          <textarea
            placeholder="Add your notes here..."
            className="w-full h-32 p-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          />
          <Button className="mt-3 bg-primary text-primary-foreground hover:bg-primary/90">Save Notes</Button>
        </CardContent>
      </Card>
    </div>
  );
}
