import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';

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
    problem: 'Recommending the most relevant movies and shows to millions of users in real time while maintaining low latency.',
    skills: ['Machine Learning', 'Recommendation Systems', 'Data Engineering'],
  },
  {
    id: 'problem-3',
    company: 'Amazon',
    icon: '📦',
    problem: 'Optimizing warehouse logistics and delivery routes to reduce shipping time and operational costs.',
    skills: ['Operations Research', 'Data Analytics', 'System Design'],
  },
  {
    id: 'problem-4',
    company: 'Google',
    icon: '🔍',
    problem: 'Processing and indexing billions of web pages to deliver search results in milliseconds.',
    skills: ['Information Retrieval', 'Distributed Computing', 'Algorithm Design'],
  },
  {
    id: 'problem-5',
    company: 'Meta',
    icon: '👥',
    problem: 'Building real-time systems handling billions of interactions and messages daily.',
    skills: ['Distributed Systems', 'Database Design', 'Message Queues'],
  },
  {
    id: 'problem-6',
    company: 'Tesla',
    icon: '⚡',
    problem: 'Processing real-time sensor data from millions of vehicles for autonomous driving.',
    skills: ['Real-time Systems', 'Embedded Systems', 'Machine Learning'],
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

export const metadata = {
  title: 'Industry Trends - SkillSetu',
  description: 'Explore real-world technology challenges and trending skills shaping the industry.',
};

export default function TrendsPage() {
  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground flex items-center gap-3 mb-2">
          <TrendingUp className="w-8 h-8 text-primary" />
          Industry Trends
        </h1>
        <p className="text-lg text-muted-foreground">
          Explore real-world technology challenges and trending skills shaping the industry.
        </p>
      </div>

      {/* Real World Problems Section */}
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Real World Problems</h2>
          <p className="text-muted-foreground">
            Discover the engineering challenges tackled by leading tech companies
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {realWorldProblems.map((problem) => (
            <Card key={problem.id} className="hover:shadow-lg transition-shadow overflow-hidden h-full">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Company Header */}
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{problem.icon}</div>
                    <h3 className="text-xl font-bold text-foreground">{problem.company}</h3>
                  </div>

                  {/* Problem Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">{problem.problem}</p>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {problem.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-block text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Skills in Boom Section */}
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Skills in Boom</h2>
          <p className="text-muted-foreground">
            The most in-demand skills that will shape your career
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingSkills.map((skill) => (
            <Card
              key={skill.id}
              className="hover:shadow-lg transition-shadow overflow-hidden cursor-pointer group"
            >
              <CardContent className="p-6 space-y-4">
                {/* Skill Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-foreground">{skill.name}</h3>
                      {skill.trending && (
                        <div className="flex items-center gap-1 text-xs text-primary font-semibold bg-primary/10 px-2 py-1 rounded-full">
                          <TrendingUp className="w-3 h-3" />
                          Trending
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Demand Level */}
                <div>
                  <p className="text-xs text-muted-foreground font-medium mb-2">Demand Level</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          skill.demand === 'Very High'
                            ? 'w-full bg-primary'
                            : skill.demand === 'High'
                              ? 'w-4/5 bg-primary/80'
                              : 'w-3/5 bg-primary/60'
                        }`}
                      />
                    </div>
                    <span className="text-xs font-semibold text-foreground whitespace-nowrap">{skill.demand}</span>
                  </div>
                </div>

                {/* Related Fields */}
                <div>
                  <p className="text-xs text-muted-foreground font-medium mb-2">Related Fields</p>
                  <div className="flex flex-wrap gap-1.5">
                    {skill.fields.map((field) => (
                      <span
                        key={field}
                        className="inline-block text-xs px-2.5 py-1 rounded-md bg-muted text-muted-foreground font-medium"
                      >
                        {field}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8 text-center border border-primary/20">
        <h3 className="text-2xl font-bold text-foreground mb-2">Ready to Master These Skills?</h3>
        <p className="text-muted-foreground mb-6">
          Start learning from industry experts and build projects that matter
        </p>
        <a
          href="/topics"
          className="inline-block bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          Explore Courses
        </a>
      </div>
    </div>
  );
}
