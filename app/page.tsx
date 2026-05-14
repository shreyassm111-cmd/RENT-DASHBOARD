'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Section */}
      <div className="w-full min-h-screen flex flex-col items-center justify-center text-center px-4 py-16">
        <div className="mb-8 inline-block">
          <div className="text-6xl font-bold text-white mb-2 drop-shadow-lg">🏢</div>
        </div>
        
        <h1 className="text-6xl md:text-7xl font-black text-white mb-4 drop-shadow-lg">
          BHELARI COMPLEX
        </h1>
        
        <p className="text-xl md:text-2xl text-blue-200 mb-12 max-w-2xl drop-shadow-md">
          Professional Property Rental Management Dashboard
        </p>

        {/* Floor Navigation Cards */}
        <div className="w-full max-w-5xl mt-16">
          <p className="text-lg text-blue-200 mb-12 font-semibold">Select a Floor to Manage:</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
            {/* Floor 1 */}
            <Link href="/floors/floor1">
              <div className="group bg-white bg-opacity-10 backdrop-blur-md border border-blue-400 border-opacity-30 p-8 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-opacity-20 hover:border-opacity-50 hover:shadow-2xl hover:-translate-y-2">
                <div className="text-5xl font-bold text-white mb-3 group-hover:scale-110 transition-transform duration-300">
                  1
                </div>
                <div className="text-xl font-bold text-white mb-2">Floor 1</div>
                <div className="inline-block bg-green-500 bg-opacity-80 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  3 Halls
                </div>
              </div>
            </Link>

            {/* Floor 2 */}
            <Link href="/floors/floor2">
              <div className="group bg-white bg-opacity-10 backdrop-blur-md border border-blue-400 border-opacity-30 p-8 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-opacity-20 hover:border-opacity-50 hover:shadow-2xl hover:-translate-y-2">
                <div className="text-5xl font-bold text-white mb-3 group-hover:scale-110 transition-transform duration-300">
                  2
                </div>
                <div className="text-xl font-bold text-white mb-2">Floor 2</div>
                <div className="inline-block bg-blue-500 bg-opacity-80 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  8 Rooms
                </div>
              </div>
            </Link>

            {/* Floor 3 */}
            <Link href="/floors/floor3">
              <div className="group bg-white bg-opacity-10 backdrop-blur-md border border-blue-400 border-opacity-30 p-8 rounded-2xl cursor-pointer transition-all duration-300 hover:bg-opacity-20 hover:border-opacity-50 hover:shadow-2xl hover:-translate-y-2">
                <div className="text-5xl font-bold text-white mb-3 group-hover:scale-110 transition-transform duration-300">
                  3
                </div>
                <div className="text-xl font-bold text-white mb-2">Floor 3</div>
                <div className="inline-block bg-purple-500 bg-opacity-80 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  4 Flats
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-24 text-blue-300 text-sm">
          <p>📅 Year 2026 | Rent Management System</p>
        </div>
      </div>
    </main>
  );
}
