'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockLeaderboard, mockUser } from '@/lib/mock-data';
import { Trophy, Flame, Medal, ChevronUp, ChevronDown } from 'lucide-react';
import Image from 'next/image';

const periods = ['This Week', 'This Month', 'All Time'];
const itemsPerPage = 10;

export function LeaderboardContent() {
  const [selectedPeriod, setSelectedPeriod] = useState('This Month');
  const [currentPage, setCurrentPage] = useState(1);

  const userRank = mockLeaderboard.find((u) => u.id === mockUser.id);
  const totalPages = Math.ceil(mockLeaderboard.length / itemsPerPage);

  const displayedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return mockLeaderboard.slice(start, start + itemsPerPage);
  }, [currentPage]);

  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const getMedalIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Medal className="w-5 h-5 text-amber-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Medal className="w-5 h-5 text-orange-600" />;
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Leaderboard</h1>
        <p className="text-muted-foreground mt-1">Compete with other learners and climb the ranks.</p>
      </div>

      {/* Period Filter */}
      <div>
        <p className="text-sm font-semibold text-foreground mb-2">Time Period</p>
        <div className="flex flex-wrap gap-2">
          {periods.map((period) => (
            <Button
              key={period}
              variant={selectedPeriod === period ? 'default' : 'outline'}
              size="sm"
              onClick={() => {
                setSelectedPeriod(period);
                setCurrentPage(1);
              }}
              className={selectedPeriod === period ? 'bg-primary text-primary-foreground' : ''}
            >
              {period}
            </Button>
          ))}
        </div>
      </div>

      {/* Your Rank */}
      {userRank && (
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Your Position</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={userRank.avatar}
                    alt={userRank.name}
                    width={48}
                    height={48}
                    className="w-full h-full"
                  />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{userRank.name}</p>
                  <p className="text-sm text-muted-foreground">{userRank.coursesCompleted} courses completed</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 mb-1">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  <span className="text-2xl font-bold text-foreground">#{userRank.rank}</span>
                </div>
                <p className="text-sm text-muted-foreground">{userRank.points} points</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Leaderboard Table */}
      <Card>
        <CardHeader>
          <CardTitle>Top Learners</CardTitle>
          <CardDescription>Rankings for {selectedPeriod.toLowerCase()}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {displayedUsers.map((user, index) => (
              <div
                key={user.id}
                className={`flex items-center justify-between p-4 rounded-lg ${
                  user.id === mockUser.id
                    ? 'bg-primary/10 border border-primary'
                    : 'bg-muted/50 hover:bg-muted/75'
                } transition-colors`}
              >
                {/* Rank and Avatar */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-8 flex items-center justify-center">
                    {getMedalIcon(user.rank)}
                  </div>
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <Image
                      src={user.avatar}
                      alt={user.name}
                      width={40}
                      height={40}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground">{user.name}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      {user.streak > 0 && (
                        <div className="flex items-center gap-1">
                          <Flame className="w-3 h-3 text-orange-500" />
                          <span>{user.streak} day streak</span>
                        </div>
                      )}
                      <span>Level {user.level}</span>
                    </div>
                  </div>
                </div>

                {/* Points */}
                <div className="text-right">
                  <p className="font-bold text-lg text-primary">{user.points.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">points</p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
              >
                <ChevronUp className="w-4 h-4" />
              </Button>

              <div className="flex items-center gap-2">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum = i + 1;
                  if (totalPages > 5) {
                    if (currentPage > 3) {
                      pageNum = currentPage - 2 + i;
                    }
                  }
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setCurrentPage(pageNum)}
                      className={currentPage === pageNum ? 'bg-primary text-primary-foreground' : ''}
                      disabled={pageNum > totalPages}
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
              >
                <ChevronDown className="w-4 h-4" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Your Rank</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">#{userRank?.rank}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {userRank ? `Ahead of ${mockLeaderboard.length - userRank.rank} learners` : ''}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Your Points</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-primary">{mockUser.points.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">+120 this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Your Streak</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-orange-500">{mockUser.streak} days</p>
            <p className="text-xs text-muted-foreground mt-1">Keep it up!</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
