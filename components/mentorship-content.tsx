'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockMentors } from '@/lib/mock-data';
import { Star, MessageCircle, Calendar, Clock, MapPin } from 'lucide-react';
import Image from 'next/image';

export function MentorshipContent() {
  const [selectedMentor, setSelectedMentor] = useState<typeof mockMentors[0] | null>(null);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');

  const handleBookSession = () => {
    if (bookingDate && bookingTime) {
      setShowBooking(false);
      alert(`Session booked with ${selectedMentor?.name} on ${bookingDate} at ${bookingTime}`);
      setSelectedMentor(null);
      setBookingDate('');
      setBookingTime('');
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mentorship</h1>
        <p className="text-muted-foreground mt-1">Connect with experienced mentors and accelerate your growth.</p>
      </div>

      {selectedMentor ? (
        // Mentor Detail View
        <div className="max-w-2xl mx-auto space-y-6">
          <Button variant="outline" onClick={() => setSelectedMentor(null)}>← Back to Mentors</Button>

          <Card>
            <CardHeader>
              <div className="flex gap-6">
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={selectedMentor.image}
                    alt={selectedMentor.name}
                    width={96}
                    height={96}
                    className="w-full h-full"
                  />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl">{selectedMentor.name}</CardTitle>
                  <CardDescription className="text-base mt-1">{selectedMentor.expertise}</CardDescription>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="font-semibold">{selectedMentor.rating}</span>
                      <span className="text-sm text-muted-foreground">({selectedMentor.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">{selectedMentor.bio}</p>
            </CardContent>
          </Card>

          {/* Session Details */}
          <Card>
            <CardHeader>
              <CardTitle>Session Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium text-foreground">Duration</p>
                    <p className="text-sm text-muted-foreground">60 minutes</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium text-foreground">Format</p>
                    <p className="text-sm text-muted-foreground">Video Call</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Availability and Booking */}
          {!showBooking ? (
            <Card>
              <CardHeader>
                <CardTitle>Availability & Pricing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium text-foreground mb-2">Available Times</p>
                  <p className="text-muted-foreground">{selectedMentor.availability}</p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-2">Session Price</p>
                  <p className="text-lg font-bold text-primary">${selectedMentor.sessionPrice} per session</p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-2">Response Time</p>
                  <p className="text-muted-foreground">{selectedMentor.responseTime}</p>
                </div>
                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11"
                  onClick={() => setShowBooking(true)}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book a Session
                </Button>
              </CardContent>
            </Card>
          ) : (
            // Booking Form
            <Card>
              <CardHeader>
                <CardTitle>Book Your Session</CardTitle>
                <CardDescription>Schedule a 1-on-1 session with {selectedMentor.name}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Date</label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Time</label>
                  <select
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
                  >
                    <option value="">Select a time</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                    <option value="16:00">4:00 PM</option>
                    <option value="17:00">5:00 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="21:00">9:00 PM</option>
                  </select>
                </div>

                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-foreground font-medium mb-2">Total Cost</p>
                  <p className="text-2xl font-bold text-primary">${selectedMentor.sessionPrice}</p>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setShowBooking(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleBookSession}
                    disabled={!bookingDate || !bookingTime}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Confirm Booking
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      ) : (
        // Mentors List
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockMentors.map((mentor) => (
              <Card key={mentor.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                {/* Header with Image */}
                <div className="relative h-40 bg-gradient-to-br from-primary to-secondary overflow-hidden">
                  <Image
                    src={mentor.image}
                    alt={mentor.name}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </div>

                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{mentor.name}</CardTitle>
                  <CardDescription className="text-sm">{mentor.expertise}</CardDescription>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mt-2">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-sm">{mentor.rating}</span>
                    <span className="text-xs text-muted-foreground">({mentor.reviews} reviews)</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Bio */}
                  <p className="text-sm text-muted-foreground line-clamp-3">{mentor.bio}</p>

                  {/* Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{mentor.availability}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{mentor.responseTime}</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="border-t border-border pt-3">
                    <p className="text-xs text-muted-foreground mb-2">Session Price</p>
                    <p className="text-lg font-bold text-primary">${mentor.sessionPrice}</p>
                  </div>

                  {/* Action Button */}
                  <Button
                    onClick={() => setSelectedMentor(mentor)}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
