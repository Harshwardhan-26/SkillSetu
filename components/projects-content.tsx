'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockProjects } from '@/lib/mock-data';
import { CheckCircle2, Clock, Code2, Zap } from 'lucide-react';
import Image from 'next/image';

const projectCategories = ['All', 'Web Development', 'Full Stack', 'AI/ML'];
const projectStatuses = ['All', 'Not Started', 'In Progress', 'Completed'];

export function ProjectsContent() {

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filteredProjects = useMemo(() => {
    return mockProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;

      const matchesStatus =
        selectedStatus === 'All' || project.status === selectedStatus;

      return matchesCategory && matchesStatus;
    });
  }, [selectedCategory, selectedStatus]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-500/10 text-green-700 border-green-200';
      case 'In Progress':
        return 'bg-blue-500/10 text-blue-700 border-blue-200';
      case 'Not Started':
        return 'bg-gray-500/10 text-gray-700 border-gray-200';
      default:
        return 'bg-muted text-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'In Progress':
        return <Zap className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Projects</h1>
        <p className="text-muted-foreground mt-1">
          Build real-world projects to master your skills.
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-4">

        {/* Category Filter */}
        <div>
          <p className="text-sm font-semibold text-foreground mb-2">Category</p>

          <div className="flex flex-wrap gap-2">
            {projectCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <p className="text-sm font-semibold text-foreground mb-2">Status</p>

          <div className="flex flex-wrap gap-2">
            {projectStatuses.map((status) => (
              <Button
                key={status}
                variant={selectedStatus === status ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedStatus(status)}
              >
                {status}
              </Button>
            ))}
          </div>
        </div>

      </div>

      {/* Results */}
      <p className="text-sm text-muted-foreground">
        Found {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredProjects.map((project) => (

          <Card
            key={project.id}
            className="overflow-hidden hover:shadow-lg transition-shadow h-full group"
          >

            <Link href={`/projects/${project.id}`}>

              {/* Image */}
              <div className="relative h-40 overflow-hidden bg-muted">

                <Image
                  src={project.image || '/placeholder.jpg'}
                  alt={project.title}
                  fill
                  sizes="(max-width:768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform"
                />

                <div className="absolute inset-0 bg-black/20 flex items-start justify-between p-4">

                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full text-white ${
                      project.difficulty === 'Beginner'
                        ? 'bg-green-500'
                        : project.difficulty === 'Intermediate'
                        ? 'bg-blue-500'
                        : 'bg-red-500'
                    }`}
                  >
                    {project.difficulty}
                  </span>

                </div>

              </div>

            </Link>

            {/* Content */}
            <CardHeader className="pb-2">

              <CardTitle className="text-lg line-clamp-2">
                {project.title}
              </CardTitle>

              <CardDescription className="line-clamp-2">
                {project.description}
              </CardDescription>

            </CardHeader>

            <CardContent className="space-y-4">

              {/* Status */}
              <div
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border w-fit text-sm font-medium ${getStatusColor(project.status)}`}
              >
                {getStatusIcon(project.status)}
                {project.status}
              </div>

              {/* Meta */}
              <div className="grid grid-cols-2 gap-3 text-sm">

                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {project.estimatedHours}h
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {project.skills.length} skills
                  </span>
                </div>

              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1">

                {project.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium"
                  >
                    {skill}
                  </span>
                ))}

                {project.skills.length > 3 && (
                  <span className="text-xs px-2 py-1 text-muted-foreground">
                    +{project.skills.length - 3} more
                  </span>
                )}

              </div>

              {/* Progress */}
              <div>

                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-muted-foreground">
                    Progress
                  </span>

                  <span className="text-xs font-semibold text-primary">
                    {project.progress}%
                  </span>
                </div>

                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>

              </div>

              {/* Button */}
              <Link href={`/projects/${project.id}`}>
                <Button className="w-full">
                  {project.status === 'Completed' ? 'Review' : 'Continue'}
                </Button>
              </Link>

            </CardContent>

          </Card>

        ))}

      </div>

      {/* Empty */}
      {filteredProjects.length === 0 && (

        <div className="text-center py-12">

          <p className="text-muted-foreground">
            No projects found matching your filters.
          </p>

          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedStatus('All');
            }}
          >
            Clear Filters
          </Button>

        </div>

      )}

    </div>
  );
}