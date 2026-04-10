import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#d8dcf2] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section with logo and nav */}
        <div className="py-6 sm:py-8 flex flex-col lg:flex-row justify-between items-center gap-4 sm:gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-tighter text-[#0a2369]">
              Event buddy.
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8">
            <Link 
              href="/" 
              className="text-sm sm:text-base text-[#5B4B9D] hover:text-[#4A3A8C] transition-colors whitespace-nowrap"
            >
              Home
            </Link>
            <Link 
              href="/signin" 
              className="text-sm sm:text-base text-[#5B4B9D] hover:text-[#4A3A8C] transition-colors whitespace-nowrap"
            >
              Sign in
            </Link>
            <Link 
              href="/signup" 
              className="text-sm sm:text-base text-[#5B4B9D] hover:text-[#4A3A8C] transition-colors whitespace-nowrap"
            >
              Sign up
            </Link>
            <Link 
              href="/privacy-policy" 
              className="text-sm sm:text-base text-[#5B4B9D] hover:text-[#4A3A8C] transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </Link>
          </nav>
        </div>

        {/* Bottom section with copyright */}
        <div className="border-t border-gray-300 py-4 sm:py-6">
          <p className="text-center text-gray-600 text-xs sm:text-sm">
            © 2025 Event buddy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}