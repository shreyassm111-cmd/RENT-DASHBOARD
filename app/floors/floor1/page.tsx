'use client';

import Link from 'next/link';
import RoomCard from '@/components/RoomCard';

export default function Floor1() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-8 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="inline-flex items-center text-green-100 hover:text-white mb-4 font-semibold transition">
            ← Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-black mb-2">BHELARI COMPLEX</h1>
          <p className="text-lg text-green-100 font-semibold">🏠 Floor 1 • 3 Halls</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex gap-3 justify-center md:justify-end flex-wrap">
            <Link href="/floors/floor2" className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold">
              Floor 2 (8 Rooms)
            </Link>
            <Link href="/floors/floor3" className="px-5 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition font-semibold">
              Floor 3 (4 Flats)
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <span className="text-3xl">🚪</span>
            Halls Management
          </h2>
          <p className="text-gray-600 mt-2">Manage rent payments and tenant information for all halls</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <RoomCard
            roomNumber="Hall 1"
            type="Hall"
            monthlyRent={15000}
          />
          <RoomCard
            roomNumber="Hall 2"
            type="Hall"
            monthlyRent={15000}
          />
          <RoomCard
            roomNumber="Hall 3"
            type="Hall"
            monthlyRent={15000}
          />
        </div>
      </div>
    </main>
  );
}
