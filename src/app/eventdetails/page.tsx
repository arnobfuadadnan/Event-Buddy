"use client";

import { useState } from "react";
import { Calendar, Clock, MapPin, Users, ArrowLeft } from "lucide-react";
import Image from "next/image";

interface Event {
  id: string;
  title: string;
  image: string;
  tags: string[];
  date: string;
  time: string;
  location: string;
  description: string;
  features: string[];
  spotsLeft: number;
  registered: number;
}

const dummyEvent: Event = {
  id: "1",
  title: "Tech Conference 2025",
  image: "/details.png",
  tags: ["Tech", "Conference", "All"],
  date: "Sunday, 14 April, 2025",
  time: "03:00 - 05:00 PM",
  location: "San Francisco, CA",
  description: "Join us for Tech Future Expo 2025, an immersive one-day technology event bringing together developers, startups, and industry leaders to explore the future of software, AI, blockchain, and cloud computing.",
  features: [
    "Keynote talks from industry pioneers",
    "Live demos of upcoming tech products",
    "Panel discussions with top tech leaders and visionaries",
    "Networking lounge for professionals and students",
    "Whether you're an aspiring developer, a seasoned engineer, or just curious about what's next in tech, this event offers something for everyone."
  ],
  spotsLeft: 20,
  registered: 2000
};

export default function EventBooking() {
  const [selectedSeats, setSelectedSeats] = useState(1);
  const seatOptions = [1, 2, 3, 4];

  return (
    <div className="min-h-screen  pt-[7rem] bg-gradient-to-br from-purple-50 via-blue-50 to-purple-50">
      {/* Header */}
        <div className="max-w-6xl mx-auto px-6 ">
          <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to event</span>
          </button>
        </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-4">
        {/* Event Image */}
        <div className="relative w-full h-[22rem] md:h-[30rem] rounded-2xl overflow-hidden shadow-lg mb-6">
          <Image
            src={dummyEvent.image}
            alt={dummyEvent.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Tags */}
        <div className="flex gap-2 mb-4">
          {dummyEvent.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-sm font-medium text-blue-600 bg-blue-100 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Event Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-[#0a2369] mb-6">
          {dummyEvent.title}
        </h1>

        {/* Event Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Date</p>
              <p className="text-sm font-medium text-gray-600">{dummyEvent.date}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Time</p>
              <p className="text-sm font-medium text-gray-600">{dummyEvent.time}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200">
            <div className="p-2 bg-blue-50 rounded-lg">
              <MapPin className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Location</p>
              <p className="text-sm font-medium text-gray-600">{dummyEvent.location}</p>
            </div>
          </div>
        </div>

        {/* Seat Selection */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8 ml-[6rem] mr-[6rem]">
          <h2 className="text-lg font-semibold text-[1.2rem] text-[#0a2369] mb-4">
            Select Number of Seats
          </h2>
          
          <div className="grid grid-cols-4 gap-3 mb-6">
            {seatOptions.map((num) => (
              <button
                key={num}
                onClick={() => setSelectedSeats(num)}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                  selectedSeats === num
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <Users className={`w-6 h-6 mb-2 ${
                  selectedSeats === num ? "text-blue-600" : "text-gray-400"
                }`} />
                <span className={`text-2xl font-bold mb-1 ${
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

          <button className="w-[9rem] ml-[22.5rem]  py-3 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg">
            Book {selectedSeats} {selectedSeats === 1 ? "Seat" : "Seats"}
          </button>
        </div>

        {/* About Event */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8">
          <h2 className="text-[1.4rem] font-bold text-[#0a2369] mb-4">About this event</h2>
          
          <p className="text-gray-600 leading-relaxed mb-4">
            {dummyEvent.description}
          </p>

          <div className="space-y-3">
            <p className="font-semibold text-[#0f172bd6]">This event will feature:</p>
            <ul className="space-y-2">
              {dummyEvent.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-600">
                  <span className="text-gray-800 mt-1">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-sm text-gray-600 mt-6 italic">
            Reserve your seat today and be part of tomorrow&apos;s innovation. Limited seats available. Advance booking required.
          </p>
        </div>

        {/* Spots Left */}
        <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200">
          <div className="p-2 bg-red-50 rounded-lg">
            <Users className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <p className="text-[1.2rem] font-semibold text-[#0f172bd6]">
              {dummyEvent.spotsLeft} Spots Left{" "}
              <span className="text-gray-500 font-normal">
                ({dummyEvent.registered} registered)
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}