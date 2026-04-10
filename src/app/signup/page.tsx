"use client";
import axios from "axios";
import { useState } from "react";

export default function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role : "user",
  });

  const [message, setMessage] = useState<string | null>(null);  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/users", formData);

  
      if (response.status === 201) {
        setMessage("User created successfully!");
        setFormData({ fullName: "", email: "", password: "", role: "user" });
  
      }
    } catch (error) {

      console.error("Error during signup:", error);
      setMessage("Error during signup. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br pt-[7rem] pb-[3rem] from-purple-100 via-blue-50 to-purple-50">      
      <div className="w-full max-w-md p-8 bg-white shadow-2xl rounded-3xl relative z-10">
        <h1 className="text-[1.9rem] font-bold text-[#0a2369] mb-4 tracking-tighter ">Sign Up</h1>
        
        <p className="text-[#4e5e8de7] text-[1.1rem] mb-6">
          Already have an account?{" "}
          <a href="/signin" className="text-[#4e5e8de7] underline hover:text-[#4F46E5] transition-colors">
            Sign in
          </a>
        </p>
        <div className="flex justify-center items-center gap-[2rem] mb-[1rem]">
          <div className="flex items-center space-x-1">
            <input
              id="user"
              type="radio"
              name="role"
              value="user"
              required
              className="text-[#6366F1] focus:ring-[#6366F1]"
              defaultChecked
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            />
            <label htmlFor="user" className="text-[#1E1B4B] text-[1.1rem] text-opacity-80 font-semibold">
              User
            </label>
          </div>
          <div className="flex items-center space-x-1">
            <input
              id="admin"
              type="radio"
              name="role"
              value="admin"
              required
              className="text-[#6366F1] focus:ring-[#6366F1]"
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            />
            <label htmlFor="admin" className="text-[#1E1B4B] text-[1.1rem] text-opacity-80 font-semibold">
              Admin
            </label>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="fullName" className="block text-[#1E1B4B] text-[1.1rem] font-semibold mb-2">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="e.g. John Doe"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all"

            />
          </div>

          <div>
            <label htmlFor="email" className="block text-[#1E1B4B] text-[1.1rem] font-semibold mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="enter your email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-[#1E1B4B] text-[1.1rem] font-semibold mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="enter your password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#6366F1] hover:bg-[#4F46E5] text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg hover:shadow-[#3B82F6CC]"
          >
            Sign up
          </button>
        </form>
         {message && (
          <div className="mt-4 text-[1rem] text-center text-blue-600 font-bold">
            {message} 
          </div>
        )}
      </div>
    </div>
  );
}