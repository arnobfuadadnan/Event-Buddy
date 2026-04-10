"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar, Clock, Upload, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; 
import { Button } from "@/components/ui/button";
import axios from 'axios';

interface Event {
  id: string;
  title: string;
  date: string;
  start_time?: string;
  end_time?: string;
  description?: string;
  location: string;
  capacity: number;
  register_seats: number | null;
  tags?: string;
  image_path?: string;
}

interface UpdateEventDialogProps {
  data: Event;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UpdateEventDialog({
  data,
  open,
  onOpenChange,
}: UpdateEventDialogProps) {
  const [formData, setFormData] = useState({
    title: data.title,
    date: data.date,
    start_time: data.start_time || "",
    end_time: data.end_time || "",
    description: data.description || "",
    location: data.location,
    capacity: data.capacity,
    tags: data.tags || "",
    image: data.image_path as any,
  });

  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);
  const [startHour, setStartHour] = useState<number>(12);
  const [startMinute, setStartMinute] = useState<number>(0);
  const [startIsAm, setStartIsAm] = useState<boolean>(true);
  
  const [endHour, setEndHour] = useState<number>(1);
  const [endMinute, setEndMinute] = useState<number>(0);
  const [endIsAm, setEndIsAm] = useState<boolean>(true);

  const startTimePickerRef = useRef<HTMLDivElement>(null);
  const endTimePickerRef = useRef<HTMLDivElement>(null);

  // Initialize form data when data prop changes
  useEffect(() => {
    setFormData({
      title: data.title,
      date: data.date,
      start_time: data.start_time || "",
      end_time: data.end_time || "",
      description: data.description || "",
      location: data.location,
      capacity: data.capacity,
      tags: data.tags || "",
      image: data.image_path as any,
    });

    // Initialize time picker values from existing data
    if (data.start_time) {
      const date = new Date(data.start_time);
      const hours = date.getHours();
      const minutes = date.getMinutes();
      
      let displayHour = hours % 12;
      if (displayHour === 0) displayHour = 12;
      
      setStartHour(displayHour);
      setStartMinute(minutes);
      setStartIsAm(hours < 12);
    }
    
    if (data.end_time) {
      const date = new Date(data.end_time);
      const hours = date.getHours();
      const minutes = date.getMinutes();
      
      let displayHour = hours % 12;
      if (displayHour === 0) displayHour = 12;
      
      setEndHour(displayHour);
      setEndMinute(minutes);
      setEndIsAm(hours < 12);
    }
  }, [data]);

  // Close time picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (startTimePickerRef.current && !startTimePickerRef.current.contains(event.target as Node)) {
        setShowStartTimePicker(false);
      }
      if (endTimePickerRef.current && !endTimePickerRef.current.contains(event.target as Node)) {
        setShowEndTimePicker(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const updatedEvent = {
      ...formData,
      start_time: formData.start_time ? new Date(formData.start_time).toISOString() : null,
      end_time: formData.end_time ? new Date(formData.end_time).toISOString() : null,
      capacity: formData.capacity,
      tags: formData.tags,
    };
    
    const formDataToSend = new FormData();
    formDataToSend.append('title', updatedEvent.title);
    formDataToSend.append('startTime', updatedEvent.start_time || '');
    formDataToSend.append('endTime', updatedEvent.end_time || '');
    formDataToSend.append('description', updatedEvent.description || '');
    formDataToSend.append('location', updatedEvent.location || '');
    formDataToSend.append('capacity', updatedEvent.capacity.toString() || '0');
    formDataToSend.append('tags', updatedEvent.tags || '');
    
    if (formData.image && formData.image instanceof File) {
      formDataToSend.append('image_path', formData.image);
    }
    
    try {
      const response = await axios.patch(`http://localhost:5000/events/${data.id}`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status === 200) {
        console.log('Event updated successfully');
        onOpenChange(false); 
        window.location.reload();
      }
    } catch (error) {
      console.error('Error updating event:', error);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, image: file });
    }
  };

  const handleDateChange = (date: Date | null) => {
    if (date) {
      setFormData({ ...formData, date: date.toISOString() }); 
    } else {
      setFormData({ ...formData, date: "" }); 
    }
  };

  const handleStartTimeSelect = () => {
    let hours = startHour;
    if (startIsAm && hours === 12) {
      hours = 0;
    } else if (!startIsAm && hours !== 12) {
      hours += 12;
    }

    const date = new Date();
    date.setHours(hours, startMinute, 0, 0);
    
    setFormData({ ...formData, start_time: date.toISOString() });
    setShowStartTimePicker(false);
  };

  const formatStartTimeForDisplay = () => {
    const displayHour = startHour;
    const displayMinute = startMinute.toString().padStart(2, '0');
    const period = startIsAm ? "AM" : "PM";
    return `${displayHour}:${displayMinute} ${period}`;
  };

  const getStartDisplayTime = () => {
    if (formData.start_time) {
      const date = new Date(formData.start_time);
      const hours = date.getHours();
      const minutes = date.getMinutes();
      
      let displayHour = hours % 12;
      if (displayHour === 0) displayHour = 12;
      
      const displayMinute = minutes.toString().padStart(2, '0');
      const period = hours >= 12 ? "PM" : "AM";
      
      return `${displayHour}:${displayMinute} ${period}`;
    }
    return formatStartTimeForDisplay();
  };

  const handleEndTimeSelect = () => {
    let hours = endHour;
    if (endIsAm && hours === 12) {
      hours = 0;
    } else if (!endIsAm && hours !== 12) {
      hours += 12;
    }

    const date = new Date();
    date.setHours(hours, endMinute, 0, 0);
    
    setFormData({ ...formData, end_time: date.toISOString() });
    setShowEndTimePicker(false);
  };

  const formatEndTimeForDisplay = () => {
    const displayHour = endHour;
    const displayMinute = endMinute.toString().padStart(2, '0');
    const period = endIsAm ? "AM" : "PM";
    return `${displayHour}:${displayMinute} ${period}`;
  };

  const getEndDisplayTime = () => {
    if (formData.end_time) {
      const date = new Date(formData.end_time);
      const hours = date.getHours();
      const minutes = date.getMinutes();
      
      let displayHour = hours % 12;
      if (displayHour === 0) displayHour = 12;
      
      const displayMinute = minutes.toString().padStart(2, '0');
      const period = hours >= 12 ? "PM" : "AM";
      
      return `${displayHour}:${displayMinute} ${period}`;
    }
    return formatEndTimeForDisplay();
  };

  const clearStartTime = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFormData({ ...formData, start_time: "" });
    setStartHour(12);
    setStartMinute(0);
    setStartIsAm(true);
  };

  const clearEndTime = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFormData({ ...formData, end_time: "" });
    setEndHour(1);
    setEndMinute(0);
    setEndIsAm(true);
  };

  // Generate hour options (1-12)
  const hourOptions = Array.from({ length: 12 }, (_, i) => i + 1);
  
  // Generate minute options (0, 5, 10, ..., 55)
  const minuteOptions = Array.from({ length: 12 }, (_, i) => i * 5);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-3xl bg-[#FFFFFF] mx-2 sm:mx-4">
        <DialogHeader className="px-4 sm:px-6 pt-4 sm:pt-6">
          <DialogTitle className="text-lg sm:text-xl md:text-2xl font-semibold text-center sm:text-left">
            Update Event
          </DialogTitle>
        </DialogHeader>
        <div className="max-h-[80vh] overflow-y-auto custom-scrollbar">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 px-4 sm:px-6 pb-4 sm:pb-6">
          {/* Title */}
          <div>
            <label className="text-sm sm:text-base font-medium text-gray-700 mb-1.5 block">
              Title
            </label>
            <Input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full text-sm sm:text-base"
              required
            />
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {/* Date */}
            <div className="sm:col-span-3 md:col-span-1">
              <div className="text-sm sm:text-base font-medium text-gray-700 mb-1.5 block">
                Date
              </div>
              <div className="relative">
                <DatePicker
                  selected={formData.date ? new Date(formData.date) : null}
                  onChange={handleDateChange}
                  placeholderText="Select Date"
                  dateFormat="dd/MM/yyyy"
                  className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Start Time */}
            <div className="sm:col-span-3 md:col-span-1">
              <label className="text-sm sm:text-base font-medium text-gray-700 mb-1.5 block">
                Start Time
              </label>
              <div className="relative" ref={startTimePickerRef}>
                <div
                  className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer flex items-center justify-between"
                  onClick={() => setShowStartTimePicker(!showStartTimePicker)}
                >
                  <span className={formData.start_time ? "text-gray-700" : "text-gray-500"}>
                    {getStartDisplayTime()}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-gray-400 text-xs">▼</span>
                    {formData.start_time && (
                      <button
                        type="button"
                        onClick={clearStartTime}
                        className="text-gray-400 hover:text-gray-600 p-1"
                      >
                        <X className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    )}
                  </div>
                </div>
                
                {/* Time Picker Dropdown */}
                {showStartTimePicker && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                    <div className="p-3 sm:p-4">
                      {/* Time Selection */}
                      <div className="flex items-center justify-center gap-2 sm:gap-4 mb-3 sm:mb-4">
                        {/* Hours */}
                        <div className="flex flex-col items-center">
                          <label className="text-xs text-gray-500 mb-1 sm:mb-2">HOURS</label>
                          <div className="border border-gray-300 rounded-lg overflow-hidden">
                            <select
                              value={startHour}
                              onChange={(e) => setStartHour(Number(e.target.value))}
                              className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm outline-none border-none"
                            >
                              {hourOptions.map((hour) => (
                                <option key={hour} value={hour}>
                                  {hour}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        
                        {/* Minutes */}
                        <div className="flex flex-col items-center">
                          <label className="text-xs text-gray-500 mb-1 sm:mb-2">MINUTES</label>
                          <div className="border border-gray-300 rounded-lg overflow-hidden">
                            <select
                              value={startMinute}
                              onChange={(e) => setStartMinute(Number(e.target.value))}
                              className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm outline-none border-none"
                            >
                              {minuteOptions.map((minute) => (
                                <option key={minute} value={minute}>
                                  {minute.toString().padStart(2, '0')}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        
                        {/* AM/PM */}
                        <div className="flex flex-col items-center">
                          <label className="text-xs text-gray-500 mb-1 sm:mb-2">AM/PM</label>
                          <div className="border border-gray-300 rounded-lg overflow-hidden">
                            <select
                              value={startIsAm ? "AM" : "PM"}
                              onChange={(e) => setStartIsAm(e.target.value === "AM")}
                              className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm outline-none border-none"
                            >
                              <option value="AM">AM</option>
                              <option value="PM">PM</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Selected Time Display */}
                      <div className="text-center mb-3 sm:mb-4">
                        <div className="text-base sm:text-lg font-semibold text-gray-800">
                          {formatStartTimeForDisplay()}
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          className="flex-1 text-xs sm:text-sm"
                          onClick={() => setShowStartTimePicker(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          type="button"
                          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm"
                          onClick={handleStartTimeSelect}
                        >
                          Select
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* End Time */}
            <div className="sm:col-span-3 md:col-span-1">
              <label className="text-sm sm:text-base font-medium text-gray-700 mb-1.5 block">
                End Time
              </label>
              <div className="relative" ref={endTimePickerRef}>
                <div
                  className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer flex items-center justify-between"
                  onClick={() => setShowEndTimePicker(!showEndTimePicker)}
                >
                  <span className={formData.end_time ? "text-gray-700" : "text-gray-500"}>
                    {getEndDisplayTime()}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-gray-400 text-xs">▼</span>
                    {formData.end_time && (
                      <button
                        type="button"
                        onClick={clearEndTime}
                        className="text-gray-400 hover:text-gray-600 p-1"
                      >
                        <X className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    )}
                  </div>
                </div>
                
                {/* Time Picker Dropdown */}
                {showEndTimePicker && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                    <div className="p-3 sm:p-4">
                      {/* Time Selection */}
                      <div className="flex items-center justify-center gap-2 sm:gap-4 mb-3 sm:mb-4">
                        {/* Hours */}
                        <div className="flex flex-col items-center">
                          <label className="text-xs text-gray-500 mb-1 sm:mb-2">HOURS</label>
                          <div className="border border-gray-300 rounded-lg overflow-hidden">
                            <select
                              value={endHour}
                              onChange={(e) => setEndHour(Number(e.target.value))}
                              className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm outline-none border-none"
                            >
                              {hourOptions.map((hour) => (
                                <option key={hour} value={hour}>
                                  {hour}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        
                        {/* Minutes */}
                        <div className="flex flex-col items-center">
                          <label className="text-xs text-gray-500 mb-1 sm:mb-2">MINUTES</label>
                          <div className="border border-gray-300 rounded-lg overflow-hidden">
                            <select
                              value={endMinute}
                              onChange={(e) => setEndMinute(Number(e.target.value))}
                              className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm outline-none border-none"
                            >
                              {minuteOptions.map((minute) => (
                                <option key={minute} value={minute}>
                                  {minute.toString().padStart(2, '0')}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        
                        {/* AM/PM */}
                        <div className="flex flex-col items-center">
                          <label className="text-xs text-gray-500 mb-1 sm:mb-2">AM/PM</label>
                          <div className="border border-gray-300 rounded-lg overflow-hidden">
                            <select
                              value={endIsAm ? "AM" : "PM"}
                              onChange={(e) => setEndIsAm(e.target.value === "AM")}
                              className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm outline-none border-none"
                            >
                              <option value="AM">AM</option>
                              <option value="PM">PM</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Selected Time Display */}
                      <div className="text-center mb-3 sm:mb-4">
                        <div className="text-base sm:text-lg font-semibold text-gray-800">
                          {formatEndTimeForDisplay()}
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          className="flex-1 text-xs sm:text-sm"
                          onClick={() => setShowEndTimePicker(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          type="button"
                          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm"
                          onClick={handleEndTimeSelect}
                        >
                          Select
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-sm sm:text-base font-medium text-gray-700 mb-1.5 block">
              Description
            </label>
            <Textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full min-h-[80px] sm:min-h-[100px] resize-none text-sm sm:text-base"
            />
          </div>

          {/* Event Location */}
          <div>
            <label className="text-sm sm:text-base font-medium text-gray-700 mb-1.5 block">
              Event Location
            </label>
            <Input
              type="text"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              className="w-full text-sm sm:text-base"
              required
            />
          </div>

          {/* Capacity and Tags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="text-sm sm:text-base font-medium text-gray-700 mb-1.5 block">
                Capacity
              </label>
              <Select
                value={formData.capacity.toString()}
                onValueChange={(value) =>
                  setFormData({ ...formData, capacity: +value })
                }
              >
                <SelectTrigger className="w-full text-sm sm:text-base">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                  <SelectItem value="200">200</SelectItem>
                  <SelectItem value="500">500</SelectItem>
                  <SelectItem value="1000">1000</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm sm:text-base font-medium text-gray-700 mb-1.5 block">
                Tags (comma separated)
              </label>
              <Input
                type="text"
                value={formData.tags}
                onChange={(e) =>
                  setFormData({ ...formData, tags: e.target.value })
                }
                className="w-full text-sm sm:text-base"
                placeholder="tech, conference, workshop"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="text-sm sm:text-base font-medium text-gray-700 mb-1.5 block">
              Image
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center hover:border-gray-400 transition-colors">
              <input
                type="file"
                id="image-upload"
                className="hidden"
                accept=".jpg,.jpeg,.png"
                onChange={handleFileChange}
              />
              <label
                htmlFor="image-upload"
                className="cursor-pointer flex flex-col items-center"
              >
                <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 mb-2" />
                <p className="text-xs sm:text-sm text-gray-600">
                  Drag or{" "}
                  <span className="text-indigo-600 font-medium">upload</span>{" "}
                  the picture here
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Max 5MB | JPG, PNG
                </p>
                {formData.image && (
                  <p className="text-xs sm:text-sm text-indigo-600 mt-2 font-medium truncate max-w-full">
                    {formData.image.name || "Current image selected"}
                  </p>
                )}
              </label>
              <div className="flex flex-col sm:flex-row gap-2 justify-center mt-3">
                <Button
                  type="button"
                  variant="outline"
                  className="text-indigo-600 border-indigo-200 hover:bg-indigo-50 text-xs sm:text-sm"
                  onClick={() => document.getElementById("image-upload")?.click()}
                >
                  Browse Files
                </Button>
                {formData.image && (
                  <Button
                    type="button"
                    variant="outline"
                    className="text-red-600 border-red-200 hover:bg-red-50 text-xs sm:text-sm"
                    onClick={() => setFormData({ ...formData, image: "" })}
                  >
                    Remove
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 sm:pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="w-full sm:w-auto px-4 sm:px-6 text-sm sm:text-base"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white w-full sm:w-auto px-4 sm:px-6 text-sm sm:text-base"
            >
              Update Event
            </Button>
          </div>
        </form>
        </div>
      </DialogContent>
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
    </Dialog>
  );
}