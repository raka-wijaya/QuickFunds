import React from 'react'

function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4">
      <div className="text-center">
        <div className="relative inline-block">
          <h1 className="text-9xl md:text-[15rem] font-extrabold text-[#2A6877] opacity-20 dark:text-gray-600">
            404
          </h1>
          <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl md:text-4xl font-bold tracking-widest text-gray-800 dark:text-gray-200">
            PAGE NOT FOUND
          </p>
        </div>
        <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-400">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <a 
          href="/" 
          className="inline-block mt-8 px-6 py-3 text-white font-semibold bg-[#2A6877] rounded-full shadow-lg transition-transform transform hover:scale-105 hover:bg-[#20515e]"
        >
          Go to Homepage
        </a>
      </div>
    </div>
  )
}

export default NotFound