"use client";

import CreateEventModal from "@/components/Event/Create";
import UpdateEventDialog from "@/components/Event/Update";
import useAdminAuthGuard from "@/lib/useAdminAuthGuard";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

interface Event {
  id: string;
  title: string;
  date: string;
  time?: string;
  description?: string;
  location: string;
  register_seats: number | null;
  capacity: number;
  tags?: string;
  image?: string;
}

export default function AdminDashboard() {
  useAdminAuthGuard();
  const [isopen, setOpen] = useState(false);
  const [isOpenEdit, setOpenEdit] = useState(false);
  const [data, setData] = useState<Event>();
  const [events, setEvents] = useState<Event[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get("http://localhost:5000/events");
        setEvents(response.data);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchEvents();
  }, []);

  const handleEdit = (d: Event) => {
    setOpenEdit(true);
    setData(d);
  };

  const handleDelete = async (eventId: string) => {
    try {
      const response = await axios.delete(`http://localhost:5000/events/${eventId}`);
      if (response.status === 200) {
        setEvents((prevEvents) => prevEvents.filter((event) => event.id !== eventId));
        console.log(`Event with id ${eventId} has been deleted.`);
      }
    } catch (error) {
      console.error("Error deleting event:", error);
    }
  };

  const handleCreateEvent = () => {
    setOpen(true);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  return (
    <div className="min-h-screen pt-[5rem] sm:pt-[6rem] md:pt-[7rem] lg:pt-[8rem] bg-gray-50 px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-600">
            Manage events, view registrations, and monitor your platform.
          </p>
        </div>

        {/* Events Management Section */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 mb-4 sm:mb-6">
            <h2 className="text-[1.2rem] sm:text-2xl font-semibold text-gray-900">
              Events Management
            </h2>
            <button
              onClick={handleCreateEvent}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 sm:px-6 py-2 rounded-md text-sm sm:text-base transition-colors w-full sm:w-auto"
            >
              Create Event
            </button>
          </div>

          {/* Desktop Table Section - Show on medium screens and above */}
          <div className="hidden md:block bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="max-h-[320px] overflow-y-auto custom-scrollbar">
              <table className="w-full">
                <thead className="sticky top-0 bg-gray-50 z-10 shadow-sm">
                  <tr className="border-b border-gray-200">
                    <th className="text-left px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm font-semibold text-gray-700">
                      Title
                    </th>
                    <th className="text-left px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm font-semibold text-gray-700">
                      Date
                    </th>
                    <th className="text-left px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm font-semibold text-gray-700">
                      Location
                    </th>
                    <th className="text-left px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm font-semibold text-gray-700">
                      Registrations
                    </th>
                    <th className="text-left px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm font-semibold text-gray-700">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((event) => (
                    <tr
                      key={event.id}
                      className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm text-indigo-700 font-medium truncate max-w-[150px] lg:max-w-none">
                        {event.title}
                      </td>
                      <td className="px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm text-gray-700">
                        {event.date ? formatDate(event.date) : "N/A"}
                      </td>
                      <td className="px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm text-gray-700 truncate max-w-[120px] lg:max-w-none">
                        {event.location}
                      </td>
                      <td className="px-4 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm text-gray-700">
                        {event.register_seats || "0"}
                      </td>
                      <td className="px-4 lg:px-6 py-3 lg:py-4">
                        <div className="flex items-center gap-2 lg:gap-3">
                          <button
                            onClick={() => router.push(`/event/${event.id}`)}
                            className="text-gray-600 hover:text-indigo-700 transition-colors p-1 rounded"
                            aria-label="View event"
                          >
                            <Eye className="w-4 h-4 lg:w-5 lg:h-5" />
                          </button>
                          <button
                            onClick={() => handleEdit(event)}
                            className="text-gray-600 hover:text-indigo-700 transition-colors p-1 rounded"
                            aria-label="Edit event"
                          >
                            <Pencil className="w-4 h-4 lg:w-5 lg:h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(event.id)}
                            className="text-gray-600 hover:text-red-600 transition-colors p-1 rounded"
                            aria-label="Delete event"
                          >
                            <Trash2 className="w-4 h-4 lg:w-5 lg:h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards Section - Show on small screens only */}
          <div className="md:hidden">
            <div className="max-h-[440px] overflow-y-auto custom-scrollbar">
              <div className="space-y-3 p-1">
                {events.map((event) => (
                  <div
                    key={event.id}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow"
                  >
                    {/* Event Header with Title and Actions */}
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-sm font-semibold text-indigo-700 truncate flex-1 mr-2">
                        {event.title}
                      </h3>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => router.push(`/event/${event.id}`)}
                          className="text-gray-600 hover:text-indigo-700 transition-colors p-1 rounded-full hover:bg-indigo-50"
                          aria-label="View event"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(event)}
                          className="text-gray-600 hover:text-indigo-700 transition-colors p-1 rounded-full hover:bg-indigo-50"
                          aria-label="Edit event"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(event.id)}
                          className="text-gray-600 hover:text-red-600 transition-colors p-1 rounded-full hover:bg-red-50"
                          aria-label="Delete event"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    {/* Event Details */}
                    <div className="space-y-2 text-xs text-gray-600">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-500">Date:</span>
                        <span className="font-semibold">{event.date ? formatDate(event.date) : "N/A"}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-500">Location:</span>
                        <span className="font-semibold text-right max-w-[120px] truncate">{event.location}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-500">Registrations:</span>
                        <span className="font-semibold bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full text-xs">
                          {event.register_seats || "0"} registered
                        </span>
                      </div>
                      {event.capacity && (
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-gray-500">Capacity:</span>
                          <span className="font-semibold">{event.capacity}</span>
                        </div>
                      )}
                    </div>

                    {/* Progress Bar for Registrations */}
                    {event.capacity && event.register_seats && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Registrations</span>
                          <span>{event.register_seats}/{event.capacity}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div 
                            className="bg-indigo-600 h-1.5 rounded-full" 
                            style={{ 
                              width: `${Math.min((event.register_seats / event.capacity) * 100, 100)}%` 
                            }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Empty State */}
          {events.length === 0 && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Pencil className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No events yet</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Get started by creating your first event to engage with your audience.
                </p>
                <button
                  onClick={handleCreateEvent}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md text-sm transition-colors"
                >
                  Create Your First Event
                </button>
              </div>
            </div>
          )}

          {/* Events Count Indicator */}
          {events.length > 0 && (
            <div className="mt-4 text-center md:text-left">
              <p className="text-xs sm:text-sm text-gray-500">
                Showing <span className="font-semibold">{Math.min(events.length, 4)}</span> of{" "}
                <span className="font-semibold">{events.length}</span> event{events.length !== 1 ? 's' : ''}
                {events.length > 4 && (
                  <span className="ml-2 text-indigo-600 font-medium">• Scroll to see more</span>
                )}
              </p>
            </div>
          )}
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

      {isopen && (
        <CreateEventModal open={isopen} onOpenChange={() => setOpen(false)} />
      )}

      {isOpenEdit && data && (
        <UpdateEventDialog 
          data={data} 
          open={isOpenEdit} 
          onOpenChange={() => setOpenEdit(false)}
        />
      )}
    </div>
  );
}