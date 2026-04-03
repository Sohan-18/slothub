'use client'

import { useState } from 'react';
import Link from 'next/link';
import NavigationBar from '@/components/NavigationBar';
import Footer from '@/components/Footer';

// Mock data for admin dashboard
const MOCK_RESOURCES = [
  {
    id: 1,
    name: 'Computer Lab 101',
    type: 'LAB',
    bookings: 45,
    capacity: 30,
    utilization: 75
  },
  {
    id: 2,
    name: 'Conference Room A',
    type: 'ROOM',
    bookings: 28,
    capacity: 10,
    utilization: 60
  },
  {
    id: 3,
    name: 'Physics Lab',
    type: 'LAB',
    bookings: 15,
    capacity: 25,
    utilization: 35
  },
  {
    id: 4,
    name: 'Digital Camera',
    type: 'EQUIPMENT',
    bookings: 18,
    capacity: 1,
    utilization: 90
  }
];

const MOCK_BOOKINGS = [
  {
    id: 1,
    resourceName: 'Computer Lab 101',
    resourceType: 'LAB',
    userName: 'John Doe',
    userEmail: 'john@example.com',
    date: '2025-09-20',
    timeSlot: '10:00 AM - 12:00 PM',
    status: 'CONFIRMED'
  },
  {
    id: 2,
    resourceName: 'Conference Room A',
    resourceType: 'ROOM',
    userName: 'Jane Smith',
    userEmail: 'jane@example.com',
    date: '2025-09-25',
    timeSlot: '2:00 PM - 4:00 PM',
    status: 'PENDING'
  },
  {
    id: 3,
    resourceName: 'Digital Camera',
    resourceType: 'EQUIPMENT',
    userName: 'Alex Johnson',
    userEmail: 'alex@example.com',
    date: '2025-10-01',
    timeSlot: '9:00 AM - 5:00 PM',
    status: 'CONFIRMED'
  },
  {
    id: 4,
    resourceName: 'Physics Lab',
    resourceType: 'LAB',
    userName: 'Mary Williams',
    userEmail: 'mary@example.com',
    date: '2025-09-22',
    timeSlot: '2:00 PM - 4:00 PM',
    status: 'CANCELLED'
  }
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [filterStatus, setFilterStatus] = useState('ALL');
  
  const filteredBookings = MOCK_BOOKINGS.filter(booking => 
    filterStatus === 'ALL' || booking.status === filterStatus
  );
  
  return (
    <div className="min-h-screen flex flex-col">
      <NavigationBar />
      
      <main className="flex-grow container mx-auto py-8 px-4">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="md:w-1/4">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center mb-4">
                <div className="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xl font-bold">
                  AU
                </div>
                <div className="ml-4">
                  <h2 className="text-lg font-semibold">Admin User</h2>
                  <p className="text-gray-600">admin@slothub.com</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2"><span className="font-medium">Role:</span> ADMIN</p>
            </div>
            
            <nav className="bg-white rounded-lg shadow-md overflow-hidden">
              <button 
                onClick={() => setActiveTab('overview')}
                className={`w-full text-left px-6 py-3 font-medium ${activeTab === 'overview' ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600' : 'hover:bg-gray-50'}`}
              >
                Dashboard Overview
              </button>
              <button 
                onClick={() => setActiveTab('resources')}
                className={`w-full text-left px-6 py-3 font-medium ${activeTab === 'resources' ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600' : 'hover:bg-gray-50'}`}
              >
                Manage Resources
              </button>
              <button 
                onClick={() => setActiveTab('bookings')}
                className={`w-full text-left px-6 py-3 font-medium ${activeTab === 'bookings' ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600' : 'hover:bg-gray-50'}`}
              >
                Manage Bookings
              </button>
              <button 
                onClick={() => setActiveTab('users')}
                className={`w-full text-left px-6 py-3 font-medium ${activeTab === 'users' ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600' : 'hover:bg-gray-50'}`}
              >
                Manage Users
              </button>
            </nav>
          </aside>
          
          <div className="md:w-3/4">
            {activeTab === 'overview' && (
              <div>
                <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold mb-2">Total Resources</h3>
                    <p className="text-3xl font-bold text-primary-600">{MOCK_RESOURCES.length}</p>
                    <p className="text-sm text-gray-500 mt-1">Across all categories</p>
                  </div>
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold mb-2">Active Bookings</h3>
                    <p className="text-3xl font-bold text-primary-600">
                      {MOCK_BOOKINGS.filter(b => b.status === 'CONFIRMED' || b.status === 'PENDING').length}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">Currently in the system</p>
                  </div>
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold mb-2">Average Utilization</h3>
                    <p className="text-3xl font-bold text-primary-600">
                      {Math.round(MOCK_RESOURCES.reduce((acc, r) => acc + r.utilization, 0) / MOCK_RESOURCES.length)}%
                    </p>
                    <p className="text-sm text-gray-500 mt-1">Across all resources</p>
                  </div>
                </div>
                
                <h2 className="text-xl font-semibold mb-4">Resource Utilization</h2>
                <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Resource Name
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Type
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Total Bookings
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Capacity
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Utilization
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {MOCK_RESOURCES.map((resource) => (
                          <tr key={resource.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {resource.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {resource.type}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {resource.bookings}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {resource.capacity}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                  <div 
                                    className="bg-primary-600 h-2.5 rounded-full" 
                                    style={{ width: `${resource.utilization}%` }}
                                  ></div>
                                </div>
                                <span className="ml-2 text-sm text-gray-700">{resource.utilization}%</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                
                <h2 className="text-xl font-semibold mb-4">Recent Bookings</h2>
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Resource
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            User
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {MOCK_BOOKINGS.slice(0, 3).map((booking) => (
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
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">{booking.userName}</div>
                              <div className="text-xs text-gray-500">{booking.userEmail}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">{booking.date}</div>
                              <div className="text-xs text-gray-500">{booking.timeSlot}</div>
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
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'resources' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h1 className="text-2xl font-bold">Manage Resources</h1>
                  <button className="btn-primary">
                    Add New Resource
                  </button>
                </div>
                
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            ID
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Name
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Type
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Capacity
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Utilization
                          </th>
                          <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {MOCK_RESOURCES.map((resource) => (
                          <tr key={resource.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {resource.id}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {resource.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {resource.type}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {resource.capacity}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                  <div 
                                    className="bg-primary-600 h-2.5 rounded-full" 
                                    style={{ width: `${resource.utilization}%` }}
                                  ></div>
                                </div>
                                <span className="ml-2 text-sm text-gray-700">{resource.utilization}%</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button className="text-primary-600 hover:text-primary-900">
                                Edit
                              </button>
                              <button className="text-red-600 hover:text-red-900 ml-4">
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'bookings' && (
              <div>
                <h1 className="text-2xl font-bold mb-6">Manage Bookings</h1>
                
                <div className="bg-white rounded-lg shadow-md p-4 mb-6">
                  <div className="flex flex-wrap gap-2">
                    <button 
                      className={`px-4 py-2 rounded-md ${filterStatus === 'ALL' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                      onClick={() => setFilterStatus('ALL')}
                    >
                      All
                    </button>
                    <button 
                      className={`px-4 py-2 rounded-md ${filterStatus === 'PENDING' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                      onClick={() => setFilterStatus('PENDING')}
                    >
                      Pending
                    </button>
                    <button 
                      className={`px-4 py-2 rounded-md ${filterStatus === 'CONFIRMED' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                      onClick={() => setFilterStatus('CONFIRMED')}
                    >
                      Confirmed
                    </button>
                    <button 
                      className={`px-4 py-2 rounded-md ${filterStatus === 'CANCELLED' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                      onClick={() => setFilterStatus('CANCELLED')}
                    >
                      Cancelled
                    </button>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Resource
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            User
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date & Time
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
                        {filteredBookings.map((booking) => (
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
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">{booking.userName}</div>
                              <div className="text-xs text-gray-500">{booking.userEmail}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">{booking.date}</div>
                              <div className="text-xs text-gray-500">{booking.timeSlot}</div>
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
                              {booking.status === 'PENDING' && (
                                <button className="text-green-600 hover:text-green-900 mr-3">
                                  Approve
                                </button>
                              )}
                              {booking.status !== 'CANCELLED' && (
                                <button className="text-red-600 hover:text-red-900">
                                  Cancel
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'users' && (
              <div>
                <h1 className="text-2xl font-bold mb-6">Manage Users</h1>
                <div className="bg-white rounded-lg shadow-md p-6 text-center">
                  <p className="text-lg text-gray-600">User management functionality will be implemented soon.</p>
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
