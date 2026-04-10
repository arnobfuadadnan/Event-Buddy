'use client';

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header(props: React.HTMLAttributes<HTMLDivElement>) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkLogin = () => {
      const token = localStorage.getItem("access_token");
      setIsLoggedIn(!!token);
    };

    checkLogin(); // initial check
    window.addEventListener("scroll", () => setScrolled(window.scrollY > 10));
    window.addEventListener("authChange", checkLogin);

    return () => {
      window.removeEventListener("authChange", checkLogin);
    };
  }, []);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("role");
    window.dispatchEvent(new Event("authChange"));
    setIsLoggedIn(false);
    setOpenMenu(false);
    router.push("/"); // redirect to home
  };

  const handleNavigation = (path: string) => {
    setOpenMenu(false);
    router.push(path);
  };

  return (
    <div
      {...props}
      className={`fixed top-0 left-0 w-full transition-all duration-300 z-50 ${
        scrolled 
          ? "bg-white bg-opacity-95 backdrop-blur-sm shadow-md" 
          : "bg-transparent"
      }`}
    >
      <div className="flex justify-between items-center px-4 sm:px-6 md:px-8 lg:px-12 py-3 sm:py-4">
        {/* Logo */}
        <div
          className={`hover:cursor-pointer text-xl sm:text-2xl md:text-[1.5rem] font-bold transition-colors duration-300 hover:text-blue-600 ${
            scrolled ? "text-[#0a2369]" : "text-[#0a2369]"
          }`}
          onClick={() => router.push("/")}
        >
          Event Buddy
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-4 xl:space-x-6">
          {!isLoggedIn ? (
            <>
              <button
                className="w-24 sm:w-28 h-10 bg-gradient-to-b from-blue-500 to-blue-600 rounded-lg cursor-pointer text-white font-medium text-sm sm:text-base shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200"
                onClick={() => handleNavigation("/signin")}
              >
                Sign In
              </button>

              <button
                className="w-24 sm:w-28 h-10 bg-gradient-to-b from-blue-500 to-blue-600 rounded-lg cursor-pointer text-white font-medium text-sm sm:text-base shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200"
                onClick={() => handleNavigation("/signup")}
              >
                Sign Up
              </button>
            </>
          ) : (
            <button
              className="w-24 h-10 bg-red-500 rounded-lg cursor-pointer text-white font-medium text-sm sm:text-base shadow-lg hover:bg-red-600 transition-all duration-200"
              onClick={handleLogout}
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className={`lg:hidden text-2xl sm:text-3xl focus:outline-none transition-colors duration-300 p-2 ${
            scrolled 
              ? "text-[#0a2369] hover:text-blue-600" 
              : "text-[#0a2369] hover:text-blue-400"
          }`}
          onClick={() => setOpenMenu(!openMenu)}
        >
          {openMenu ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {openMenu && (
        <div
          className={`lg:hidden transition-all duration-300 ${
            scrolled 
              ? "bg-white bg-opacity-95 backdrop-blur-sm shadow-lg" 
              : "bg-blue-600 bg-opacity-95 backdrop-blur-sm"
          }`}
        >
          <div className="flex flex-col items-center py-4 space-y-4">
            {!isLoggedIn ? (
              <>
                <button
                  className={`w-4/5 max-w-xs py-3 rounded-lg font-medium text-lg transition-colors duration-200 ${
                    scrolled
                      ? "bg-blue-500 text-white hover:bg-blue-600"
                      : "bg-white text-blue-600 hover:bg-blue-50"
                  }`}
                  onClick={() => handleNavigation("/signin")}
                >
                  Sign In
                </button>

                <button
                  className={`w-4/5 max-w-xs py-3 rounded-lg font-medium text-lg transition-colors duration-200 ${
                    scrolled
                      ? "bg-blue-500 text-white hover:bg-blue-600"
                      : "bg-white text-blue-600 hover:bg-blue-50"
                  }`}
                  onClick={() => handleNavigation("/signup")}
                >
                  Sign Up
                </button>
              </>
            ) : (
              <button
                className={`w-4/5 max-w-xs py-3 rounded-lg font-medium text-lg transition-colors duration-200 ${
                  scrolled
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : "bg-white text-red-600 hover:bg-red-50"
                }`}
                onClick={handleLogout}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}