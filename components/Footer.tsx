'use client'

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-100 p-4 mt-auto">
      <div className="container mx-auto text-center text-gray-600">
        &copy; {new Date().getFullYear()} SlotHub - A Unified Booking System
      </div>
    </footer>
  );
}
