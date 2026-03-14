'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockAssessments } from '@/lib/mock-data';
import { ArrowLeft, Clock, BarChart3, AlertCircle } from 'lucide-react';

export default function AssessmentDetailPage() {
  const params = useParams();
  const assessment = mockAssessments.find(a => a.id === params.id);

  if (!assessment) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-foreground">Assessment not found</h1>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Back Button */}
      <Link href="/assessments">
        <Button variant="outline" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Assessments
        </Button>
      </Link>

      {/* Assessment Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-3">{assessment.title}</h1>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground">{assessment.timeLimit} minutes</span>
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground">{assessment.totalQuestions} questions</span>
          </div>
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            <span className="text-muted-foreground">Pass Score: {assessment.passingScore}%</span>
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Difficulty</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${
              assessment.difficulty === 'Beginner' ? 'text-green-600' :
              assessment.difficulty === 'Intermediate' ? 'text-blue-600' :
              'text-red-600'
            }`}>{assessment.difficulty}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{assessment.totalQuestions}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Passing Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{assessment.passingScore}%</div>
          </CardContent>
        </Card>
      </div>

      {/* Start Assessment */}
      <Card>
        <CardHeader>
          <CardTitle>Ready to Start?</CardTitle>
          <CardDescription>You have {assessment.timeLimit} minutes to complete this assessment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                Once you start, the timer will begin. Make sure you have uninterrupted time to complete the assessment.
                You need to score at least {assessment.passingScore}% to pass.
              </p>
            </div>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11">
              Start Assessment
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Sample Questions */}
      <Card>
        <CardHeader>
          <CardTitle>Sample Questions</CardTitle>
          <CardDescription>Preview the types of questions you'll encounter</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {assessment.questions.slice(0, 3).map((question, index) => (
            <div key={question.id} className="border-b border-border pb-6 last:border-b-0 last:pb-0">
              <h4 className="font-semibold text-foreground mb-3">Question {index + 1}</h4>
              <p className="text-muted-foreground mb-4">{question.text}</p>
              <div className="space-y-2">
                {question.options.map((option, optIndex) => (
                  <label key={optIndex} className="flex items-center gap-3 p-3 rounded border border-border hover:bg-muted/50 cursor-pointer">
                    <input type="radio" name={`q-${question.id}`} className="w-4 h-4" />
                    <span className="text-foreground">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle>Common Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold text-foreground mb-1">How many attempts do I get?</h4>
            <p className="text-muted-foreground text-sm">You can retake this assessment unlimited times. Your highest score will be recorded.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-1">Is there a time limit?</h4>
            <p className="text-muted-foreground text-sm">Yes, you have {assessment.timeLimit} minutes to complete this assessment.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-1">Will I see my answers after finishing?</h4>
            <p className="text-muted-foreground text-sm">Yes, after completing the assessment, you'll see your score and can review your answers.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
