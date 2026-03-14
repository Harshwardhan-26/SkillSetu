'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const realWorldProblems = [
  {
    id: 'problem-1',
    company: 'Uber',
    icon: '🚗',
    problem: 'Ride-sharing platforms must compute the fastest routes between drivers and riders in real time across millions of map nodes.',
    skills: ['Graph Algorithms', 'Optimization', 'Distributed Systems'],
  },
  {
    id: 'problem-2',
    company: 'Netflix',
    icon: '🎬',
    problem: 'Recommending the most relevant movies and shows to millions of users in real time.',
    skills: ['Machine Learning', 'Recommendation Systems', 'Data Engineering'],
  },
  {
    id: 'problem-3',
    company: 'Amazon',
    icon: '📦',
    problem: 'Optimizing warehouse logistics and delivery routes to reduce shipping time.',
    skills: ['Operations Research', 'Data Analytics', 'System Design'],
  },
  {
    id: 'problem-4',
    company: 'Google',
    icon: '🔍',
    problem: 'Processing and indexing billions of web pages to deliver search results in milliseconds.',
    skills: ['Information Retrieval', 'Distributed Computing', 'Algorithm Design'],
  },
];

const trendingSkills = [
  {
    id: 'skill-1',
    name: 'Machine Learning',
    demand: 'Very High',
    fields: ['AI', 'Data Science', 'Automation'],
    trending: true,
  },
  {
    id: 'skill-2',
    name: 'Cloud Computing',
    demand: 'Very High',
    fields: ['DevOps', 'Scaling', 'Infrastructure'],
    trending: true,
  },
  {
    id: 'skill-3',
    name: 'System Design',
    demand: 'High',
    fields: ['Backend', 'Architecture', 'Interviews'],
    trending: true,
  },
  {
    id: 'skill-4',
    name: 'Cybersecurity',
    demand: 'High',
    fields: ['Security', 'Compliance', 'Protection'],
    trending: true,
  },
  {
    id: 'skill-5',
    name: 'Data Engineering',
    demand: 'Very High',
    fields: ['Big Data', 'Analytics', 'Pipelines'],
    trending: true,
  },
  {
    id: 'skill-6',
    name: 'AI Agents',
    demand: 'Very High',
    fields: ['LLM', 'Automation', 'Intelligence'],
    trending: true,
  },
  {
    id: 'skill-7',
    name: 'DevOps',
    demand: 'High',
    fields: ['CI/CD', 'Deployment', 'Infrastructure'],
    trending: false,
  },
  {
    id: 'skill-8',
    name: 'API Development',
    demand: 'High',
    fields: ['Backend', 'Integration', 'REST/GraphQL'],
    trending: false,
  },
];

export function HotTopics() {
  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-primary" />
          Hot Topics
        </h2>
        <p className="text-muted-foreground mt-1">
          Discover trending industry problems and the skills currently in demand.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Real World Problems */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">
            Real World Problems
          </h3>

          <div className="space-y-3">
            {realWorldProblems.map((problem) => (
              <Card key={problem.id} className="hover:shadow-md transition-shadow overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <div className="text-3xl flex-shrink-0">
                      {problem.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground mb-1">
                        {problem.company}
                      </h4>

                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {problem.problem}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {problem.skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-block text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Trending Skills */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">
            Skills in Boom
          </h3>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">

            {trendingSkills.map((skill) => (
              <Link key={skill.id} href="/trends">
                <Card className="hover:shadow-md transition-shadow overflow-hidden cursor-pointer group">
                  <CardContent className="p-4">

                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex-1 min-w-0">

                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-foreground">
                            {skill.name}
                          </h4>

                          {skill.trending && (
                            <div className="flex items-center gap-1 text-xs text-primary font-semibold">
                              <TrendingUp className="w-3 h-3" />
                              Trending
                            </div>
                          )}
                        </div>

                        <p className="text-xs text-muted-foreground mt-1">
                          Demand: {skill.demand}
                        </p>

                      </div>
                    </div>

                    {/* Demand Bar */}
                    <div className="mb-3">
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            skill.demand === 'Very High'
                              ? 'w-full bg-primary'
                              : skill.demand === 'High'
                              ? 'w-4/5 bg-primary/80'
                              : 'w-3/5 bg-primary/60'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Fields */}
                    <div className="flex flex-wrap gap-1.5">
                      {skill.fields.map((field) => (
                        <span
                          key={field}
                          className="inline-block text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground"
                        >
                          {field}
                        </span>
                      ))}
                    </div>

                  </CardContent>
                </Card>
              </Link>
            ))}

          </div>
        </div>

      </div>

      {/* CTA */}
      <div className="flex justify-center pt-4">
        <Link href="/trends">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
            Explore Industry Trends
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

    </div>
  );
}