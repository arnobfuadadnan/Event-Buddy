"use client"

import Image from "next/image"
import { Calendar, Clock, MapPin, Users } from "lucide-react"
import { useRouter } from "next/navigation"

export interface Event {
  id: string
  title: string
  description: string
  image_path: string;
  startTime: string; 
  endTime: string;
  date: string;
  time: string
  location: string
  tags: string
  capacity: number
  register_seats : number |null
}

interface EventCardProps {
  event: Event
}

const formatTimeRange = (startTime: string, endTime: string) => {
  const start = new Date(startTime);
  const end = new Date(endTime);

  const options: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  };

  const startFormatted = start.toLocaleTimeString('en-US', options);
  const endFormatted = end.toLocaleTimeString('en-US', options);

  return `${startFormatted}-${endFormatted}`;
};

const formatDay = (date: string) => {
  const day = new Date(date).toLocaleString('en-US', { weekday: 'long' });
  return day;
};

const formatMonthAndDay = (date: string) => {
  const month = new Date(date).toLocaleString('en-US', { month: 'long' });
  const day = new Date(date).getDate();
  return { month, day };
};

export default function EventCard({ event }: EventCardProps) {
  const router = useRouter();
  const timeRange = formatTimeRange(event.startTime, event.endTime);
  const { month, day } = formatMonthAndDay(event.date);
  const dayOfWeek = formatDay(event.date);
  const tagsArray = event.tags && typeof event.tags === "string" 
    ? event.tags.split(",").map(tag => tag.trim()) 
    : [];
  const spotsLeft = event.capacity - (event.register_seats || 0);
  const imageUrl = event.image_path ? `http://localhost:5000${event.image_path}` : "/details.png";


  return (
    <div 
      className="group bg-white rounded-2xl sm:rounded-[20px] overflow-hidden shadow-sm hover:shadow-lg sm:hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer w-full"
      onClick={() => router.push(`/event/${event.id}`)}
    >
      {/* Hero Image with Date Badge */}
      <div className="relative h-48 sm:h-52 md:h-60 lg:h-[240px] overflow-hidden">
        <Image
          src={imageUrl}
          alt={event.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {/* Date Badge */}
        <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-white rounded-lg sm:rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 shadow-md">
          <div className="text-blue-600 font-bold text-xs sm:text-sm uppercase tracking-wide">
            {month}
          </div>
          <div className="text-gray-900 font-bold text-2xl sm:text-3xl leading-none">
            {day}
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 md:p-6 space-y-3 sm:space-y-4">
        {/* Title */}
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
          {event.title}
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed line-clamp-2 sm:line-clamp-3">
          {event.description}
        </p>

        {/* Event Details */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-3 text-xs sm:text-[0.8rem] text-gray-600">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 flex-shrink-0" />
            <span className="truncate">{dayOfWeek}</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 flex-shrink-0" />
            <span className="truncate">{timeRange}</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 flex-shrink-0" />
            <span className="truncate flex-1">{event.location}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {tagsArray.length > 0 ? (
            tagsArray.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 bg-blue-50 text-blue-700 rounded-md sm:rounded-lg text-xs font-medium flex-shrink-0"
              >
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full flex-shrink-0"></span>
                <span className="truncate max-w-[80px] sm:max-w-none">{tag}</span>
              </span>
            ))
          ) : (
            <span className="text-gray-500 text-xs">No tags available</span>
          )}
          {tagsArray.length > 3 && (
            <span className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-medium">
              +{tagsArray.length - 3} more
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-700">
            <Users className="w-3 h-3 sm:w-4 sm:h-4 text-purple-600 flex-shrink-0" />
            <span className="font-medium whitespace-nowrap">{spotsLeft} Spots Left</span>
          </div>
          <div className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">
            Total {event.capacity} Seats
          </div>
        </div>
      </div>
    </div>
  )
}