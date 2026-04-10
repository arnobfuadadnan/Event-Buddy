"use client";

import useAuthGuard from "@/lib/useAuthGuard";
import { Calendar, Clock, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

interface BookedEvent {
  id: string;
  event_id: string;
  seats_booked: number;
  event: {
    id: string;
    title: string;
    date: string;
    startTime: string;
    endTime: string;
    location: string;
    capacity: number;
  };
}

interface DashboardEvent  {
  id: string;
  month: string;
  day: number;
  dayOfWeek: string;
  title: string;
  time: string;
  location: string;
  capacity: number;
}

export default function Dashboard() {
  useAuthGuard();
  const [userName, setUserName] = useState<string>("");
  const [userId, setUserId] = useState<string>("");
  const [bookedEvents, setBookedEvents] = useState<DashboardEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (token) {
      try{
      const decodedToken: any = jwtDecode(token);
      const userId = decodedToken.user_id; 

      axios
        .get(`http://localhost:5000/users/${userId}`)
        .then((response) => {
          const fullName = response.data.fullName;
          if (fullName) {
            const firstName = fullName.split(" ")[0];
            setUserName(firstName);
          }
        })
        .catch((error) => {
          console.error("Error fetching user data", error);
        });
        fetchUserBookedEvents(userId);
      } catch (error) {
        console.error("Error decoding token:", error);
      }
    }
  }, []);

  const fetchUserBookedEvents = async (userId: string) => {
    try {
      setIsLoading(true);
      const response = await axios.get(`http://localhost:5000/booked-events/user/${userId}`);
      const bookedEvents: BookedEvent[] = response.data;

      const eventMap = new Map<string, DashboardEvent>();
      
      bookedEvents.forEach(bookedEvent => {
        const event = bookedEvent.event;
        const eventDate = new Date(event.date);
        
        const month = eventDate.toLocaleString('en-US', { month: 'short' }).toUpperCase();
        const day = eventDate.getDate();
        const dayOfWeek = eventDate.toLocaleString('en-US', { weekday: 'long' });
        
        const startTime = new Date(event.startTime);
        const endTime = new Date(event.endTime);
        const time = `${startTime.toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit',
          hour12: true 
        })}-${endTime.toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit',
          hour12: true 
        })}`;

        if (eventMap.has(event.id)) {
          const existingEvent = eventMap.get(event.id)!;
          existingEvent.capacity += bookedEvent.seats_booked;
        } else {
          eventMap.set(event.id, {
            id: event.id,
            month,
            day,
            dayOfWeek,
            title: event.title,
            time,
            location: event.location,
            capacity: bookedEvent.seats_booked
          });
        }
      });

      setBookedEvents(Array.from(eventMap.values()));
    } catch (error) {
      console.error("Error fetching booked events:", error);
      setBookedEvents([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelRegistration = async (eventId: string) => {
    if (!confirm("Are you sure you want to cancel this registration?")) {
      return;
    }

    const token = localStorage.getItem("access_token");
    if (!token) {
      alert("User not logged in. Please log in to continue.");
      return;
    }

    let userId: string | null = null;
    try {
      const decodedToken: any = jwtDecode(token);
      userId = decodedToken.user_id;
    } catch (error) {
      console.error("Error decoding token:", error);
      alert("Failed to decode the token. Please try again.");
      return;
    }

    if (!userId) {
      alert("User ID not found in token.");
      return;
    }

    try {
      const response = await axios.get(`http://localhost:5000/booked-events/user/${userId}`);
      const userBookings = response.data.filter((booking: BookedEvent) =>
        booking.event_id === eventId
      );

      if (userBookings.length === 0) {
        alert("No booking found for this event.");
        return;
      }

      const deletePromises = userBookings.map((booking: BookedEvent) =>
        axios.delete(`http://localhost:5000/booked-events/${booking.id}`)
      );

      await Promise.all(deletePromises);
      fetchUserBookedEvents(userId);
      alert("Registration cancelled successfully!");
    } catch (error) {
      console.error("Error cancelling registration:", error);
      alert("Failed to cancel registration. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50  pt-[5rem] sm:pt-[6rem] md:pt-[7rem] lg:pt-[8rem] px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 mb-2 sm:mb-3">
            User Dashboard
          </h1>
          <p className="text-base sm:text-lg text-purple-600">
            Welcome back, {userName || "User"}! Here you can manage your event registrations.
          </p>
        </div>

        {/* My Registered Events Section */}
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 sm:mb-6">
            My Registered Events
          </h2>

          {/* Event Cards Container with Fixed Height */}
          <div className="max-h-[480px] sm:max-h-[520px] overflow-y-auto custom-scrollbar">
            <div className="space-y-3 sm:space-y-4">
              {isLoading ? (
                <div className="text-center py-8">
                  <p className="text-gray-600">Loading your events...</p>
                </div>
              ) : bookedEvents.length === 0 ? (
                <div className="text-center py-8 bg-white rounded-lg shadow-sm border border-gray-200">
                  <div className="max-w-md mx-auto px-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Calendar className="w-6 h-6 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No events registered</h3>
                    <p className="text-gray-500 text-sm mb-4">
                      You haven&apos;t registered for any events yet. Start exploring available events!
                    </p>
                    <button
                      onClick={() => router.push("/")}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md text-sm transition-colors"
                    >
                      Browse Events
                    </button>
                  </div>
                </div>
              ) : (
                bookedEvents.map((event) => (
                  <div
                    key={event.id}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 hover:shadow-md transition-shadow"
                  >
                    {/* Event Info */}
                    <div className="flex items-start gap-4 sm:gap-6 flex-1">
                      {/* Date Display */}
                      <div className="flex flex-col items-center min-w-[60px] sm:min-w-[70px]">
                        <span className="text-blue-600 font-bold text-sm sm:text-base uppercase">
                          {event.month}
                        </span>
                        <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-none">
                          {event.day}
                        </span>
                      </div>

                      {/* Event Details */}
                      <div className="flex flex-col gap-2 flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 truncate">
                          {event.title}
                        </h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-gray-600">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            <span className="text-xs sm:text-sm">{event.dayOfWeek}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4" />
                            <span className="text-xs sm:text-sm">{event.time}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-4 h-4" />
                            <span className="text-xs sm:text-sm truncate">{event.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs sm:text-sm font-medium text-gray-700 bg-blue-50 px-2 sm:px-3 py-1 rounded-full">
                            {event.capacity} {event.capacity === 1 ? 'Seat' : 'Seats'} Booked
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Cancel Button */}
                    <div className="flex justify-end sm:justify-start">
                      <button
                        onClick={() => handleCancelRegistration(event.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 sm:px-6 py-2 rounded-md text-sm sm:text-base transition-colors w-full sm:w-auto"
                      >
                        Cancel Registration
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Events Count Indicator */}
          {bookedEvents.length > 0 && (
            <div className="mt-4 text-center sm:text-left">
              <p className="text-xs sm:text-sm text-gray-500">
                Showing <span className="font-semibold">{Math.min(bookedEvents.length, 4)}</span> of{" "}
                <span className="font-semibold">{bookedEvents.length}</span> event{bookedEvents.length !== 1 ? 's' : ''}
                {bookedEvents.length > 4 && (
                  <span className="ml-2 text-blue-600 font-medium">• Scroll to see more</span>
                )}
              </p>
            </div>
          )}
        </div>

        {/* Browse More Events Button */}
        <div className="flex justify-center mt-6 sm:mt-8">
          <button 
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 rounded-md text-sm sm:text-base transition-colors w-full sm:w-auto"
            onClick={() => router.push('/')}
          >
            Browse More Events
          </button>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx global>{`
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #c7d2fe #f1f5f9;
        }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #c7d2fe;
          border-radius: 10px;
          transition: all 0.3s ease;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a5b4fc;
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}