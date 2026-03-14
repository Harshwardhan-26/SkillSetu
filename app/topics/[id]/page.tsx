'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockTopics } from '@/lib/mock-data';
import { ArrowLeft, Users, Star, Clock, BookOpen } from 'lucide-react';

export default function TopicDetailPage() {
  const params = useParams();
  const topic = mockTopics.find(t => t.id === params.id);

  if (!topic) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-foreground">Topic not found</h1>
      </div>
    );
  }

  const curriculum = Array.from({ length: topic.lessons }, (_, i) => ({
    id: `lesson-${i + 1}`,
    title: `Lesson ${i + 1}: Module ${Math.floor(i / 3) + 1}`,
    duration: Math.floor(Math.random() * 90) + 20,
    completed: i < topic.completedLessons,
  }));

  return (
    <div className="p-6 space-y-6">
      {/* Back Button */}
      <Link href="/topics">
        <Button variant="outline" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Topics
        </Button>
      </Link>

      {/* Topic Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold text-foreground mb-2">{topic.title}</h1>
          <p className="text-lg text-muted-foreground mb-4">{topic.description}</p>
          
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              <span className="text-muted-foreground">{topic.studentsEnrolled.toLocaleString()} students</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400" />
              <span className="text-muted-foreground">{topic.rating} ({Math.floor(Math.random() * 500) + 100} reviews)</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <span className="text-muted-foreground">{topic.lessons * 40} minutes total</span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Continue Learning
            </Button>
            <Button variant="outline">Add to Wishlist</Button>
          </div>
        </div>

        <div>
          <div className="relative h-60 rounded-lg overflow-hidden">
            <Image
              src={topic.image}
              alt={topic.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Your Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{topic.completedLessons} / {topic.lessons} lessons completed</span>
              <span className="font-bold text-primary">{topic.progress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full"
                style={{ width: `${topic.progress}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Curriculum */}
      <Card>
        <CardHeader>
          <CardTitle>Course Curriculum</CardTitle>
          <CardDescription>{topic.lessons} lessons</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {curriculum.map((lesson) => (
              <div 
                key={lesson.id}
                className={`p-4 rounded-lg border flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors ${
                  lesson.completed ? 'border-primary/30 bg-primary/5' : 'border-border'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    lesson.completed ? 'bg-primary border-primary' : 'border-border'
                  }`}>
                    {lesson.completed && <span className="text-white text-xs">✓</span>}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{lesson.title}</p>
                    <p className="text-xs text-muted-foreground">{lesson.duration} minutes</p>
                  </div>
                </div>
                <BookOpen className={`w-4 h-4 ${lesson.completed ? 'text-primary' : 'text-muted-foreground'}`} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* About Instructor */}
      <Card>
        <CardHeader>
          <CardTitle>About Instructor</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary to-secondary flex-shrink-0" />
            <div>
              <h3 className="font-bold text-foreground">{topic.instructor}</h3>
              <p className="text-sm text-muted-foreground mt-1">Experienced educator with expertise in {topic.category}. Known for making complex topics accessible.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
