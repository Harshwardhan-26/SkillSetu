'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockTopics } from '@/lib/mock-data';
import { Upload, CheckCircle2, BookOpen, Zap } from 'lucide-react';

export function SyllabusContent() {

  const [hasUploadedFile, setHasUploadedFile] = useState(false);
  const [fileName, setFileName] = useState('');

  const [detectedTopics, setDetectedTopics] = useState<string[]>([])
  const [domains, setDomains] = useState<string[]>([])
  const [recommendedCourses, setRecommendedCourses] = useState<any[]>([]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];

  if (!file) return;

  if (file.type !== 'application/pdf') {
    alert('Please upload a PDF file.');
    return;
  }

  setFileName(file.name);

  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/analyze-syllabus', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to analyze syllabus');
    }

    const data = await response.json();

    console.log('Syllabus analysis result:', data);

    setDetectedTopics(data.detectedTopics || [])
    setDomains(data.domains || [])
    console.log("Detected domains:", data.domains);
    setRecommendedCourses(data.recommendedCourses || []);

    setHasUploadedFile(true);

  } catch (error) {
    console.error(error);
    alert('Error analyzing syllabus. Please try again.');
  }
};

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Syllabus Analyzer</h1>
        <p className="text-muted-foreground mt-1">
          Upload your syllabus and get personalized course recommendations.
        </p>
      </div>

      {!hasUploadedFile ? (

        /* Upload Section */

        <div className="max-w-2xl">

          <Card className="border-2 border-dashed">

            <CardContent className="pt-12 pb-12">

              <div className="text-center space-y-6">

                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Upload className="w-8 h-8 text-primary" />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Upload Your Syllabus
                  </h3>

                  <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                    Upload a PDF of your course syllabus to get AI-powered
                    course recommendations and learning path suggestions.
                  </p>
                </div>

                <div className="space-y-3">

                  <label>

                    <div className="flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors cursor-pointer font-semibold">

                      <Upload className="w-5 h-5" />
                      Choose File

                    </div>

                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                    />

                  </label>

                  <p className="text-xs text-muted-foreground">
                    PDF files up to 10MB
                  </p>

                </div>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">

                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">
                      AI-Powered
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Smart analysis
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">
                      Instant
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Get results fast
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">
                      Personalized
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Custom path
                    </p>
                  </div>

                </div>

              </div>

            </CardContent>

          </Card>

        </div>

      ) : (

        <div className="space-y-6">

          <Card className="border-l-4 border-l-green-500">

            <CardHeader>

              <div className="flex items-center gap-3">

                <CheckCircle2 className="w-5 h-5 text-green-500" />

                <div>
                  <CardTitle className="text-sm">
                    Syllabus Analyzed
                  </CardTitle>

                  <CardDescription className="text-xs">
                    {fileName}
                  </CardDescription>
                </div>

              </div>

            </CardHeader>

          </Card>

          {/* Extracted Topics */}

          <Card>

            <CardHeader>

              <CardTitle className="text-lg">
                Identified Topics
              </CardTitle>

              <CardDescription>
                Topics extracted from your syllabus
              </CardDescription>

            </CardHeader>

            <CardContent>

              <div className="flex flex-wrap gap-2">

                {detectedTopics.map((topic) => (

                  <span
                    key={topic}
                    className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium"
                  >
                    {topic}
                  </span>

                ))}

              </div>

            </CardContent>

          </Card>

          {/* ⭐ NEW SECTION ADDED HERE */}

          <Card>

            <CardHeader>

              <CardTitle className="text-lg">
                Career Domains
              </CardTitle>

              <CardDescription>
                Domains mapped from detected skills
              </CardDescription>

            </CardHeader>

            <CardContent>

              <div className="flex flex-wrap gap-2">

                {domains.map((domain) => (

                  <span
                    key={domain}
                    className="px-3 py-1.5 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                  >
                    {domain}
                  </span>

                ))}

              </div>

            </CardContent>

          </Card>

          {/* Recommended Courses */}

          <Card>

            <CardHeader>

              <CardTitle className="text-lg">
                Recommended Courses
              </CardTitle>

              <CardDescription>
                Personalized learning path based on your syllabus
              </CardDescription>

            </CardHeader>

            <CardContent className="space-y-4">

              {recommendedCourses.map((course) => (

                <div
                  key={course.id}
                  className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >

                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>

                  <div className="flex-1 min-w-0">

                    <p className="font-semibold text-foreground">
                      {course.title}
                    </p>

                    <p className="text-sm text-muted-foreground mt-1">
                      {course.description}
                    </p>

                    <div className="flex items-center gap-2 mt-2">

                      <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                        {course.category}
                      </span>

                      <span className="text-xs px-2 py-1 rounded-full bg-muted font-medium">
                        {course.difficulty}
                      </span>

                    </div>

                  </div>

                  <Link href={`/topics/${course.id}`}>
                    <Button size="sm">
                      Enroll
                    </Button>
                  </Link>

                </div>

              ))}

            </CardContent>

          </Card>

          <div className="flex gap-3">

            <Button
              variant="outline"
              onClick={() => {
                setHasUploadedFile(false);
                setFileName('');
                setDetectedTopics([]);
                setRecommendedCourses([]);
              }}
            >
              Upload Another File
            </Button>

            <Button>
              Download Learning Path
            </Button>

          </div>

        </div>

      )}

    </div>
  );
}