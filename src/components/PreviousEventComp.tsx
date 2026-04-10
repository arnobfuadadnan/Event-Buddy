import { useEffect, useState } from "react";
import EventList from "./EventList";
import axios from "axios";

export default function PreviousEventComp() {
 
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get("http://localhost:5000/events");
        const filteredEvents = response.data.filter((event: any) => {
          const eventDate = new Date(event.date); // Convert event date to Date object
          const currentDate = new Date(); // Current date

          // Check if the event date is before the current date
          return eventDate < currentDate;
        });
        setEvents(filteredEvents);
      } catch (error) {
        setError("Failed to fetch events. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex justify-center items-center">
        <p className="text-xl text-gray-600">Loading events...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex justify-center items-center">
        <p className="text-xl text-red-600">{error}</p>
      </div>
    );
  }
 

  return (
     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Previous Events
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover the previous events, conferences, and meetups
            </p>
          </div>
          <EventList events={events} />
          </div>
        </div>
  );
}
