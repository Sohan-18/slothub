'use client'

import { useState } from 'react';
import Link from 'next/link';
import NavigationBar from '@/components/NavigationBar';
import Footer from '@/components/Footer';

// Mock data for user's bookings
const MOCK_BOOKINGS = [
  {
    id: 1,
    resourceName: 'Computer Lab 101',
    resourceType: 'LAB',
    date: '2025-09-20',
    timeSlot: '10:00 AM - 12:00 PM',
    status: 'CONFIRMED'
  },
  {
    id: 2,
    resourceName: 'Conference Room A',
    resourceType: 'ROOM',
    date: '2025-09-25',
    timeSlot: '2:00 PM - 4:00 PM',
    status: 'PENDING'
  },
  {
    id: 3,
    resourceName: 'Digital Camera',
    resourceType: 'EQUIPMENT',
    date: '2025-10-01',
    timeSlot: '9:00 AM - 5:00 PM',
    status: 'CONFIRMED'
  }
];

// Mock data for user's waitlist
const MOCK_WAITLIST = [
  {
    id: 1,
    resourceName: 'Physics Lab',
    resourceType: 'LAB',
    date: '2025-09-22',
    timeSlot: '2:00 PM - 4:00 PM',
    position: 2
  }
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('bookings');
  
  return (
    <div className="min-h-screen flex flex-col">
      <NavigationBar />
      
      <main className="flex-grow container mx-auto py-8 px-4">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="md:w-1/4">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center mb-4">
                <div className="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xl font-bold">
                  SU
                </div>
                <div className="ml-4">
                  <h2 className="text-lg font-semibold">Student User</h2>
                  <p className="text-gray-600">student@slothub.com</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2"><span className="font-medium">Role:</span> STUDENT</p>
            </div>
            
            <nav className="bg-white rounded-lg shadow-md overflow-hidden">
              <button 
                onClick={() => setActiveTab('bookings')}
                className={`w-full text-left px-6 py-3 font-medium ${activeTab === 'bookings' ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600' : 'hover:bg-gray-50'}`}
              >
                My Bookings
              </button>
              <button 
                onClick={() => setActiveTab('waitlist')}
                className={`w-full text-left px-6 py-3 font-medium ${activeTab === 'waitlist' ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600' : 'hover:bg-gray-50'}`}
              >
                My Waitlist
              </button>
              <button 
                onClick={() => setActiveTab('profile')}
                className={`w-full text-left px-6 py-3 font-medium ${activeTab === 'profile' ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600' : 'hover:bg-gray-50'}`}
              >
                Profile Settings
              </button>
            </nav>
          </aside>
          
          <div className="md:w-3/4">
            {activeTab === 'bookings' && (
              <div>
                <h1 className="text-2xl font-bold mb-6">My Bookings</h1>
                <Link href="/resources" className="btn-primary inline-block mb-6">
                  Book New Resource
                </Link>
                
                {MOCK_BOOKINGS.length === 0 ? (
                  <div className="bg-white rounded-lg shadow-md p-6 text-center">
                    <p className="text-lg text-gray-600">You don't have any bookings yet.</p>
                    <Link href="/resources" className="text-primary-600 hover:underline mt-2 inline-block">
                      Browse available resources
                    </Link>
                  </div>
                ) : (
                  <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Resource
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Date
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Time
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Status
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {MOCK_BOOKINGS.map((booking) => (
                            <tr key={booking.id}>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div>
                                    <div className="text-sm font-medium text-gray-900">
                                      {booking.resourceName}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                      {booking.resourceType}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {booking.date}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {booking.timeSlot}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                  booking.status === 'CONFIRMED' 
                                    ? 'bg-green-100 text-green-800' 
                                    : booking.status === 'PENDING'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : 'bg-red-100 text-red-800'
                                }`}>
                                  {booking.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <button className="text-red-600 hover:text-red-900 ml-2">
                                  Cancel
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'waitlist' && (
              <div>
                <h1 className="text-2xl font-bold mb-6">My Waitlist</h1>
                
                {MOCK_WAITLIST.length === 0 ? (
                  <div className="bg-white rounded-lg shadow-md p-6 text-center">
                    <p className="text-lg text-gray-600">You are not on any waitlists.</p>
                  </div>
                ) : (
                  <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Resource
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Date
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Time
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Waitlist Position
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {MOCK_WAITLIST.map((item) => (
                            <tr key={item.id}>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div>
                                    <div className="text-sm font-medium text-gray-900">
                                      {item.resourceName}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                      {item.resourceType}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {item.date}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {item.timeSlot}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                  Position {item.position}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <button className="text-red-600 hover:text-red-900 ml-2">
                                  Remove
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'profile' && (
              <div>
                <h1 className="text-2xl font-bold mb-6">Profile Settings</h1>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <form>
                    <div className="mb-4">
                      <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        defaultValue="Student User"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        defaultValue="student@slothub.com"
                        readOnly
                      />
                    </div>
                    <div className="mb-6">
                      <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                        New Password
                      </label>
                      <input
                        id="password"
                        type="password"
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        placeholder="Leave blank to keep current password"
                      />
                    </div>
                    <div className="flex items-center justify-end">
                      <button
                        type="submit"
                        className="btn-primary"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
