"use client";
import Link from "next/link";
import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signin() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      console.log(formData)
      const response = await axios.post("http://localhost:5000/auth/login", formData);
      console.log(response)

      if (response.status === 200) {
        const { access_token, refresh_token, role } = response.data;

        localStorage.setItem("access_token", access_token);
        localStorage.setItem("refresh_token", refresh_token);
        localStorage.setItem("role", role);
        window.dispatchEvent(new Event("authChange"));

        // Redirect based on user role
        const userRole = response.data.role;
        if (userRole === "admin") {
          router.push("/admindashboard");
        } else if (userRole === "user") {
          router.push("/userdashboard");
        }
      }
    } catch (error) {
      console.error("Error during login:", error);
      setMessage("Invalid email or password.");
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-purple-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-[1.9rem] font-bold text-[#0a2369] mb-4 tracking-tighter">Sign in</h1>

        <p className="text-[#4e5e8de7] text-[1.1rem] mb-6">
          New User?{" "}
          <Link
            href="/signup"
            className="text-[#4e5e8de7] underline hover:text-[#4F46E5] transition-colors"
          >
            Create an account
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-[#1E1B4B] text-[1.1rem] font-semibold mb-2"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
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

          {/* <div className="flex justify-center items-center gap-[2rem] mb-[1rem]">
            <div className="flex items-center space-x-1">
              <input
                id="user"
                type="radio"
                name="role"
                value="user"
                checked={formData.role === "user"}
                onChange={() => setFormData({ ...formData, role: "user" })}
                required
                className="text-[#6366F1] focus:ring-[#6366F1]"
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
                checked={formData.role === "admin"}
                onChange={() => setFormData({ ...formData, role: "admin" })}
                required
                className="text-[#6366F1] focus:ring-[#6366F1]"
              />
              <label htmlFor="admin" className="text-[#1E1B4B] text-[1.1rem] text-opacity-80 font-semibold">
                Admin
              </label>
            </div>
          </div> */}

          <button
            type="submit"
            className="w-full bg-[#6366F1] hover:bg-[#4F46E5] text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg hover:shadow-[#3B82F6CC]"
          >
            Sign In
          </button>
        </form>

        {message && (
          <div className="mt-2 text-red-500 text-center font-semibold">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
