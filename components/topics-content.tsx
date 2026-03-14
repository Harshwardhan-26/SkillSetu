'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { mockTopics } from '@/lib/mock-data'
import { Search, Star, Users, Clock } from 'lucide-react'

const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced']
const categories = ['All', 'Web Development', 'Full Stack', 'Computer Science', 'Cloud', 'AI/ML']

export function TopicsContent() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('All')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredTopics = useMemo(() => {
    return mockTopics.filter((topic) => {
      const matchesSearch =
        topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        topic.description.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesDifficulty =
        selectedDifficulty === 'All' || topic.difficulty === selectedDifficulty

      const matchesCategory =
        selectedCategory === 'All' || topic.category === selectedCategory

      return matchesSearch && matchesDifficulty && matchesCategory
    })
  }, [searchTerm, selectedDifficulty, selectedCategory])

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Explore Topics</h1>
        <p className="text-muted-foreground mt-1">
          Discover and learn from our comprehensive course library.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search topics by title or keyword..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 h-11 bg-muted/50"
        />
      </div>

      {/* Filters */}
      <div className="space-y-4">

        {/* Difficulty */}
        <div>
          <p className="text-sm font-semibold text-foreground mb-2">
            Difficulty Level
          </p>

          <div className="flex flex-wrap gap-2">
            {difficulties.map((difficulty) => (
              <Button
                key={difficulty}
                variant={selectedDifficulty === difficulty ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedDifficulty(difficulty)}
              >
                {difficulty}
              </Button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div>
          <p className="text-sm font-semibold text-foreground mb-2">
            Category
          </p>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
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

      </div>

      {/* Results */}
      <p className="text-sm text-muted-foreground">
        Found {filteredTopics.length} course{filteredTopics.length !== 1 ? 's' : ''}
      </p>

      {/* Topic Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredTopics.map((topic) => (
          <Card
            key={topic.id}
            className="overflow-hidden hover:shadow-lg transition-shadow h-full group"
          >

            <Link href={`/topics/${topic.id}`}>

              {/* Image */}
              <div className="relative h-40 overflow-hidden bg-muted">
                <Image
                  src={topic.image || '/placeholder.jpg'}
                  alt={topic.title}
                  fill
                  sizes="(max-width:768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/20 flex items-start justify-between p-4">

                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full text-white ${
                      topic.difficulty === 'Beginner'
                        ? 'bg-green-500'
                        : topic.difficulty === 'Intermediate'
                        ? 'bg-blue-500'
                        : 'bg-red-500'
                    }`}
                  >
                    {topic.difficulty}
                  </span>

                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary text-primary-foreground">
                    {topic.category}
                  </span>

                </div>
              </div>

            </Link>

            {/* Content */}
            <CardHeader className="pb-2">
              <CardTitle className="text-lg line-clamp-2">
                {topic.title}
              </CardTitle>

              <CardDescription className="line-clamp-2">
                {topic.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">

              {/* Instructor + Rating */}
              <div className="flex items-center justify-between text-sm">

                <span className="text-muted-foreground">
                  by {topic.instructor}
                </span>

                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-semibold">{topic.rating}</span>
                </div>

              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 text-sm">

                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {topic.studentsEnrolled} students
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {topic.lessons} lessons
                  </span>
                </div>

              </div>

              {/* Progress */}
              {topic.progress > 0 && (
                <div>

                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-muted-foreground">
                      Progress
                    </span>

                    <span className="text-xs font-semibold text-primary">
                      {topic.progress}%
                    </span>
                  </div>

                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                      style={{ width: `${topic.progress}%` }}
                    />
                  </div>

                </div>
              )}

              {/* Button */}
              <Link href={`/topics/${topic.id}`}>
                <Button className="w-full">
                  {topic.progress > 0 ? 'Continue Learning' : 'Start Course'}
                </Button>
              </Link>

            </CardContent>
          </Card>
        ))}

      </div>

      {/* Empty State */}
      {filteredTopics.length === 0 && (
        <div className="text-center py-12">

          <p className="text-muted-foreground">
            No topics found matching your filters.
          </p>

          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSearchTerm('')
              setSelectedDifficulty('All')
              setSelectedCategory('All')
            }}
          >
            Clear Filters
          </Button>

        </div>
      )}

    </div>
  )
}