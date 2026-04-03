'use client'

import { useState } from 'react';
import Link from 'next/link';

import NavigationBar from '@/components/NavigationBar';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <NavigationBar />
      
      <main className="flex-grow">
        <div className="container mx-auto py-10 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Welcome to SlotHub</h2>
            <p className="text-lg mb-8">
              The unified booking and waitlist system for campus resources
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">Book Rooms</h3>
                <p>Reserve classrooms, labs, and meeting spaces in advance</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">Equipment Access</h3>
                <p>Schedule time with specialized equipment and resources</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">Office Hours</h3>
                <p>Book appointments with mentors and faculty members</p>
              </div>
            </div>
            
            <div className="mt-8">
              <Link 
                href="/auth/register" 
                className="btn-primary mr-4"
              >
                Get Started
              </Link>
              <Link 
                href="/resources" 
                className="text-primary-600 hover:underline"
              >
                Browse Resources
              </Link>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
