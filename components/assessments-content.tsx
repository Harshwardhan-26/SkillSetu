'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockAssessments } from '@/lib/mock-data';
import { CheckCircle2, Clock, BookOpen, AlertCircle } from 'lucide-react';

export function AssessmentsContent() {
  const [selectedAssessment, setSelectedAssessment] = useState<typeof mockAssessments[0] | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelectAnswer = (questionId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleNext = () => {
    if (currentQuestion < (selectedAssessment?.questions.length || 0) - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const handleStartAssessment = (assessment: typeof mockAssessments[0]) => {
    setSelectedAssessment(assessment);
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResults(false);
  };

  const handleBackToList = () => {
    setSelectedAssessment(null);
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResults(false);
  };

  if (selectedAssessment) {
    if (showResults) {
      // Results View
      const correctAnswers = selectedAssessment.questions.filter((q) => {
        const selected = selectedAnswers[q.id];
        return selected !== undefined && selected === q.correctAnswer;
      });
      const score = Math.round((correctAnswers.length / selectedAssessment.questions.length) * 100);
      const passed = score >= selectedAssessment.passingScore;

      return (
        <div className="p-6 space-y-6">
          <Button variant="outline" onClick={handleBackToList}>← Back to Assessments</Button>

          <div className="max-w-2xl mx-auto">
            <Card className="text-center">
              <CardHeader className="space-y-4">
                <div className={`text-6xl font-bold ${passed ? 'text-green-500' : 'text-orange-500'}`}>
                  {score}%
                </div>
                <CardTitle className="text-2xl">
                  {passed ? 'Congratulations!' : 'Keep Trying!'}
                </CardTitle>
                <CardDescription>
                  You answered {correctAnswers.length} out of {selectedAssessment.questions.length} questions correctly.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {passed ? (
                  <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <div className="text-left">
                      <p className="font-semibold text-green-900">Assessment Passed!</p>
                      <p className="text-sm text-green-700">You've earned 50 points for completing this assessment.</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0" />
                    <div className="text-left">
                      <p className="font-semibold text-orange-900">Score Below Passing</p>
                      <p className="text-sm text-orange-700">You need {selectedAssessment.passingScore}% to pass. Try again!</p>
                    </div>
                  </div>
                )}

                <Button variant="outline" onClick={handleBackToList} className="w-full">
                  Return to Assessments
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      );
    }

    // Assessment Quiz View
    const question = selectedAssessment.questions[currentQuestion];

    return (
      <div className="p-6 space-y-6">
        <Button variant="outline" onClick={handleBackToList}>← Back to Assessments</Button>

        <div className="max-w-2xl mx-auto space-y-6">
          {/* Progress */}
          <Card>
            <CardHeader>
              <CardTitle>{selectedAssessment.title}</CardTitle>
              <CardDescription>
                Question {currentQuestion + 1} of {selectedAssessment.questions.length}
              </CardDescription>
              <div className="flex gap-2 mt-4">
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                    style={{ width: `${((currentQuestion + 1) / selectedAssessment.questions.length) * 100}%` }}
                  />
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Question */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{question.text}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(question.id, index)}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                    selectedAnswers[question.id] === index
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswers[question.id] === index
                        ? 'border-primary bg-primary'
                        : 'border-muted-foreground'
                    }`}>
                      {selectedAnswers[question.id] === index && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                    <span className="font-medium">{option}</span>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex-1"
            >
              Previous
            </Button>
            {currentQuestion === selectedAssessment.questions.length - 1 ? (
              <Button
                onClick={handleSubmit}
                disabled={Object.keys(selectedAnswers).length < selectedAssessment.questions.length}
                className="flex-1 bg-primary text-primary-foreground"
              >
                Submit Assessment
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={selectedAnswers[question.id] === undefined}
                className="flex-1 bg-primary text-primary-foreground"
              >
                Next
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Assessments List View
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Assessments</h1>
        <p className="text-muted-foreground mt-1">Test your knowledge with quizzes and assessments.</p>
      </div>

      {/* Assessments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockAssessments.map((assessment) => (
          <Link key={assessment.id} href={`/assessments/${assessment.id}`} className="group">
            <Card className="hover:shadow-lg transition-shadow h-full">
            <CardHeader>
              <CardTitle className="text-lg line-clamp-2">{assessment.title}</CardTitle>
              <CardDescription>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    assessment.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                    assessment.difficulty === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {assessment.difficulty}
                  </span>
                </div>
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Stats */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{assessment.totalQuestions} questions</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{assessment.timeLimit} minutes</span>
                </div>
              </div>

              {/* Progress Bar */}
              {assessment.completedQuestions > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-muted-foreground">Progress</span>
                    <span className="text-xs font-semibold text-primary">
                      {assessment.completedQuestions}/{assessment.totalQuestions}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                      style={{ width: `${(assessment.completedQuestions / assessment.totalQuestions) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Action Button */}
              <Button
                onClick={() => handleStartAssessment(assessment)}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {assessment.completedQuestions > 0 ? 'Continue' : 'Start Assessment'}
              </Button>
            </CardContent>
          </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
