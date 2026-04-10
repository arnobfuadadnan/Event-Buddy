"use client";

import { useState ,useEffect } from "react";
import { Calendar, Clock, MapPin, Users, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from "axios";

interface Event {
  id: string;
  title: string;
  image_path: string;
  tags: string;
  date: string;
  time: string;
  location: string;
  description: string;
  features: string[];
  registered: number;
  startTime: string;
  endTime: string;
  capacity:number
  register_seats : number |null
}

interface BookEventDto {
  user_id: string;
  event_id: string;
  seats_booked: number;
}

export default function EventBooking({id}:{id:string}) {
  const router = useRouter();  
  const queryClient = useQueryClient();
  const [selectedSeats, setSelectedSeats] = useState(1);
  const [userId, setUserId] = useState<string>("");
  const seatOptions = [1, 2, 3, 4];
  const [isBooking, setIsBooking] = useState(false);
  const [bookingError, setBookingError] = useState<string>("");
  

  // Get user ID from token
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      try {
        const decodedToken: any = JSON.parse(atob(token.split('.')[1]));
        setUserId(decodedToken.user_id);
      } catch (error) {
        console.error("Error decoding token:", error);
      }
    }
  }, []);

  // Fetch event details
  const { data: event, isLoading, refetch } = useQuery<Event>({
    queryKey: ["event_details", id],
    queryFn: async () => {
      const res = await fetch(`http://localhost:5000/events/${id}`);
      if (!res.ok) throw new Error("Event not found");
      return res.json();
    },
    enabled: !!id, 
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-[7rem] bg-gradient-to-br from-purple-50 via-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading event details...</p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen pt-[7rem] bg-gradient-to-br from-purple-50 via-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg mb-4">Event not found</p>
          <button 
            onClick={() => router.push("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  // Simple booking function without useMutation
  const handleBookEvent = async () => {
    if (!userId) {
      alert("Please log in to book events");
      router.push("/signin");
      return;
    }

    if (!event) {
      alert("Event not found");
      return;
    }

    // Calculate available seats
    if(event.register_seats==null){
      event.register_seats=0
    }
    const availableSeats = event.capacity - event.register_seats;

    if (selectedSeats > availableSeats) {
      alert(`Only ${availableSeats} seats available`);
      return;
    }

    const bookData: BookEventDto = {
      user_id: userId,
      event_id: event.id,
      seats_booked: selectedSeats,
    };

    setIsBooking(true);
    setBookingError("");

    try {
      const response = await axios.post('http://localhost:5000/booked-events', bookData);
     
      await refetch();
      
      alert("Event booked successfully!");
      router.push("/userdashboard");
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Failed to book event. Please try again.";
      setBookingError(errorMessage);
      alert(errorMessage);
    } finally {
      setIsBooking(false);
    }
  };

  const formatTimeRange = (startTime: string, endTime: string) => {
    const start = new Date(startTime);
    const end = new Date(endTime);

    const options: Intl.DateTimeFormatOptions = {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    };

    const startFormatted = start.toLocaleTimeString("en-US", options);
    const endFormatted = end.toLocaleTimeString("en-US", options);

    return `${startFormatted}-${endFormatted}`;
  };

  const formatDay = (date: string) => {
    const day = new Date(date).toLocaleString("en-US", { weekday: "long" });
    return day;
  };

  const formatMonthAndDay = (date: string) => {
    const month = new Date(date).toLocaleString("en-US", { month: "long" });
    const day = new Date(date).getDate();
    return { month, day };
  };

  const timeRange = formatTimeRange(event.startTime, event.endTime);
  const { month, day } = formatMonthAndDay(event.date);
  const dayOfWeek = formatDay(event.date);
  const tagsArray = event?.tags ? event.tags.split(",").map(tag => tag.trim()) : [];
  if(event.register_seats==null){
      event.register_seats=0
  }
  const spotsLeft = event.capacity - (event.register_seats || 0);
  const imageUrl = event.image_path ? `http://localhost:5000${event.image_path}` : "/details.png";


  return (
    <div className="min-h-screen pt-[5rem] sm:pt-[6rem] lg:pt-[7rem] bg-gradient-to-br from-purple-50 via-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <button 
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:-translate-x-1" />
            <span className="text-sm sm:text-base font-medium">Back to events</span>
          </button>
        </div>

        {/* Main Content */}
        <div className="space-y-6 sm:space-y-8">
          {/* Event Image */}
          <div className="relative w-full h-48 sm:h-64 md:h-80 lg:h-96 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={imageUrl}
              alt={event.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tagsArray.map((tag) => (
              <span
                key={tag}
                className="px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium text-blue-600 bg-blue-100 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Event Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0a2369] leading-tight">
            {event.title}
          </h1>

          {/* Event Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <div className="flex items-center gap-3 p-3 sm:p-4 bg-white rounded-lg sm:rounded-xl border border-gray-200">
              <div className="p-2 bg-blue-50 rounded-lg flex-shrink-0">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Date</p>
                <p className="text-sm font-medium text-gray-600 truncate">{`${dayOfWeek}, ${month} ${day}`}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 sm:p-4 bg-white rounded-lg sm:rounded-xl border border-gray-200">
              <div className="p-2 bg-blue-50 rounded-lg flex-shrink-0">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Time</p>
                <p className="text-sm font-medium text-gray-600 truncate">{timeRange}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 sm:p-4 bg-white rounded-lg sm:rounded-xl border border-gray-200">
              <div className="p-2 bg-blue-50 rounded-lg flex-shrink-0">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Location</p>
                <p className="text-sm font-medium text-gray-600 truncate">{event.location}</p>
              </div>
            </div>
          </div>

          {/* Seat Selection */}
          <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 p-4 sm:p-6 lg:p-8">
            <h2 className="text-lg sm:text-xl font-semibold text-[#0a2369] mb-4 sm:mb-6 text-center">
              Select Number of Seats
            </h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
              {seatOptions.map((num) => (
                <button
                  key={num}
                  onClick={() => setSelectedSeats(num)}
                  className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 transition-all ${
                    selectedSeats === num
                      ? "border-blue-600 bg-blue-50 shadow-md"
                      : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
                  }`}
                >
                  <Users className={`w-5 h-5 sm:w-6 sm:h-6 mb-2 ${
                    selectedSeats === num ? "text-blue-600" : "text-gray-400"
                  }`} />
                  <span className={`text-xl sm:text-2xl font-bold mb-1 ${
                    selectedSeats === num ? "text-blue-600" : "text-gray-900"
                  }`}>
                    {num}
                  </span>
                  <span className={`text-xs ${
                    selectedSeats === num ? "text-blue-600" : "text-gray-500"
                  }`}>
                    {num === 1 ? "Seat" : "Seats"}
                  </span>
                </button>
              ))}
            </div>

            <div className="text-center">
              {spotsLeft < selectedSeats && (
                <p className="text-red-500 text-sm mb-3">
                  Only {spotsLeft} seats available
                </p>
              )}
              
              <button 
                onClick={handleBookEvent}
                disabled={isBooking || spotsLeft < selectedSeats}
                className={`w-full sm:w-auto min-w-[200px] py-3 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg sm:rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                  !isBooking && spotsLeft >= selectedSeats ? 'hover:from-blue-700 hover:to-indigo-700' : ''
                }`}
              >
                {isBooking ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Booking...
                  </span>
                ) : (
                  `Book ${selectedSeats} ${selectedSeats === 1 ? "Seat" : "Seats"}`
                )}
              </button>
            </div>
          </div>

          {/* About Event */}
          <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 p-4 sm:p-6 lg:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0a2369] mb-4">About this event</h2>
            
            <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
              {event.description}
            </p>

            <p className="text-sm sm:text-base text-gray-600 mt-6 italic">
              Reserve your seat today and be part of tomorrow&apos;s innovation. Limited seats available. Advance booking required.
            </p>
          </div>

          {/* Spots Left */}
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200">
            <div className="p-2 bg-red-50 rounded-lg flex-shrink-0">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" />
            </div>
            <div>
              <p className="text-base sm:text-lg font-semibold text-[#0f172bd6]">
                {spotsLeft} Spots Left{" "}
                <span className="text-gray-500 font-normal text-sm sm:text-base">
                  ({event.register_seats} registered)
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}