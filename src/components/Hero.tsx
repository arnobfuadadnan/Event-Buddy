'use client'

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <div 
      className="w-full min-h-screen sm:h-[38rem] bg-cover bg-center text-white flex flex-col items-center justify-center px-4 sm:px-6 lg:px-12 py-12 sm:py-0"
      style={{ backgroundImage: "url('./heroBG.png')" }}
    >
      {/* Main Content Container */}
      <div className="w-full max-w-6xl mx-auto text-center">
        {/* Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] text-center text-[#0a2369] font-sans font-medium tracking-tight leading-[1.1] sm:leading-[1]'>
            Discover <br className="hidden sm:block"/>  
            <span className="bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
              Amazing
            </span>{' '}
            Events
          </h1>
        </motion.div>

        {/* Description */}
        <motion.p 
          className='text-base sm:text-lg md:text-xl text-center max-w-2xl lg:max-w-3xl mx-auto mt-6 sm:mt-[1.7rem] text-[#00103b] leading-relaxed'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Find and book events that match your interests. From tech conferences to music festivals, we&apos;ve got you covered
        </motion.p>

        {/* Search Section */}
        <motion.div 
          className='flex flex-col justify-center items-center w-full mt-8 sm:mt-12 lg:mt-[3rem] gap-4 sm:gap-6 px-4 sm:px-0'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className='text-[#0a2369] text-lg sm:text-xl md:text-[1.4rem] font-sans font-bold text-center'>
            Find Your Next Event
          </h2>
          
          {/* Search Input and Button Container */}
          <div className='flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 w-full max-w-md sm:max-w-lg lg:max-w-2xl'>
            {/* Search Input */}
            <div className="w-full sm:flex-1">
              <input 
                type="text" 
                id="userInput" 
                className="w-full h-12 sm:h-14 px-4 text-base sm:text-lg text-[#0a2369] border-2 border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all duration-200 placeholder-blue-300"
                placeholder="Search Events" 
              />
            </div>
            
            {/* Search Button */}
            <motion.button 
              className='w-full sm:w-auto min-w-[120px] h-12 sm:h-14 px-6 bg-gradient-to-b from-blue-500 to-blue-600 text-white font-semibold rounded-lg sm:rounded-xl cursor-pointer hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg'
              whileHover={{
                scale: 1.05,
                boxShadow: '0px 6px 20px rgba(59, 130, 246, 0.6)',
              }}
              whileTap={{
                scale: 0.98,
              }}
              transition={{
                duration: 0.2,
                ease: "easeInOut",
              }}
            >
              <span className="text-base sm:text-lg font-medium">Search</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}