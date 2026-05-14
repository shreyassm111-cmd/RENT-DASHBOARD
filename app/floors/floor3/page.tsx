'use client';

import Link from 'next/link';
import RoomCard from '@/components/RoomCard';

export default function Floor3() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-8 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="inline-flex items-center text-purple-100 hover:text-white mb-4 font-semibold transition">
            ← Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-black mb-2">BHELARI COMPLEX</h1>
          <p className="text-lg text-purple-100 font-semibold">🏢 Floor 3 • 4 Flats</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex gap-3 justify-center md:justify-end flex-wrap">
            <Link href="/floors/floor1" className="px-5 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-semibold">
              Floor 1 (3 Halls)
            </Link>
            <Link href="/floors/floor2" className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold">
              Floor 2 (8 Rooms)
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <span className="text-3xl">🏠</span>
            Flats Management
          </h2>
          <p className="text-gray-600 mt-2">Manage rent payments and tenant information for all flats</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <RoomCard
            roomNumber="1"
            type="Flat"
            monthlyRent={12000}
          />
          <RoomCard
            roomNumber="2"
            type="Flat"
            monthlyRent={12000}
          />
          <RoomCard
            roomNumber="3"
            type="Flat"
            monthlyRent={12000}
          />
          <RoomCard
            roomNumber="4"
            type="Flat"
            monthlyRent={12000}
          />
        </div>
      </div>
    </main>
  );
}
