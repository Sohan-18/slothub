'use client'

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import NavigationBar from '@/components/NavigationBar';
import Footer from '@/components/Footer';

// Mock data for resources (will be replaced with actual API calls later)
const MOCK_RESOURCES = [
  {
    id: 1,
    name: 'Computer Lab 101',
    description: 'Main computer lab with 30 workstations. Each station has a high-performance computer with development software installed.',
    type: 'LAB',
    capacity: 30,
    location: 'Main Building, Floor 1',
    availability: [
      { day: 'Monday', slots: ['8:00 AM - 10:00 AM', '10:00 AM - 12:00 PM', '1:00 PM - 3:00 PM', '3:00 PM - 5:00 PM'] },
      { day: 'Tuesday', slots: ['8:00 AM - 10:00 AM', '10:00 AM - 12:00 PM', '1:00 PM - 3:00 PM', '3:00 PM - 5:00 PM'] },
      { day: 'Wednesday', slots: ['8:00 AM - 10:00 AM', '10:00 AM - 12:00 PM', '1:00 PM - 3:00 PM', '3:00 PM - 5:00 PM'] },
      { day: 'Thursday', slots: ['8:00 AM - 10:00 AM', '10:00 AM - 12:00 PM', '1:00 PM - 3:00 PM', '3:00 PM - 5:00 PM'] },
      { day: 'Friday', slots: ['8:00 AM - 10:00 AM', '10:00 AM - 12:00 PM', '1:00 PM - 3:00 PM'] }
    ]
  },
  {
    id: 2,
    name: 'Conference Room A',
    description: 'Small meeting room with projector, whiteboard, and video conferencing equipment.',
    type: 'ROOM',
    capacity: 10,
    location: 'Admin Building, Floor 2',
    availability: [
      { day: 'Monday', slots: ['9:00 AM - 11:00 AM', '11:00 AM - 1:00 PM', '2:00 PM - 4:00 PM'] },
      { day: 'Tuesday', slots: ['9:00 AM - 11:00 AM', '11:00 AM - 1:00 PM', '2:00 PM - 4:00 PM'] },
      { day: 'Wednesday', slots: ['9:00 AM - 11:00 AM', '11:00 AM - 1:00 PM', '2:00 PM - 4:00 PM'] },
      { day: 'Thursday', slots: ['9:00 AM - 11:00 AM', '11:00 AM - 1:00 PM', '2:00 PM - 4:00 PM'] },
      { day: 'Friday', slots: ['9:00 AM - 11:00 AM', '11:00 AM - 1:00 PM'] }
    ]
  },
  {
    id: 3,
    name: 'Physics Lab',
    description: 'Laboratory with equipment for physics experiments. Includes oscilloscopes, circuit components, and mechanics equipment.',
    type: 'LAB',
    capacity: 25,
    location: 'Science Building, Floor 3',
    availability: [
      { day: 'Monday', slots: ['10:00 AM - 12:00 PM', '2:00 PM - 4:00 PM'] },
      { day: 'Wednesday', slots: ['10:00 AM - 12:00 PM', '2:00 PM - 4:00 PM'] },
      { day: 'Friday', slots: ['10:00 AM - 12:00 PM'] }
    ]
  },
  {
    id: 4,
    name: 'Digital Camera',
    description: 'Professional DSLR Camera with various lenses for photography projects.',
    type: 'EQUIPMENT',
    capacity: 1,
    location: 'Media Center',
    availability: [
      { day: 'Monday', slots: ['9:00 AM - 5:00 PM'] },
      { day: 'Tuesday', slots: ['9:00 AM - 5:00 PM'] },
      { day: 'Wednesday', slots: ['9:00 AM - 5:00 PM'] },
      { day: 'Thursday', slots: ['9:00 AM - 5:00 PM'] },
      { day: 'Friday', slots: ['9:00 AM - 3:00 PM'] }
    ]
  }
];

export default function ResourceDetails() {
  const params = useParams();
  const resourceId = Number(params.id);
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [showForm, setShowForm] = useState(false);
  
  const resource = MOCK_RESOURCES.find(r => r.id === resourceId);
  
  if (!resource) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Resource Not Found</h1>
        <p className="mb-6">The resource you are looking for does not exist.</p>
        <Link href="/resources" className="btn-primary">
          Back to Resources
        </Link>
      </div>
    );
  }
  
  const availabilityForDay = resource.availability.find(a => a.day === selectedDay);
  
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Just display an alert for now - would be replaced with API call
    alert(`Booking submitted!\nResource: ${resource.name}\nDate: ${bookingDate}\nTime: ${selectedSlot}`);
    
    // Reset form
    setSelectedSlot('');
    setBookingDate('');
    setShowForm(false);
  };
  
  // Get tomorrow's date as the default minimum date for booking
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];
  
  return (
    <div className="min-h-screen flex flex-col">
      <NavigationBar />
      
      <main className="flex-grow container mx-auto py-8 px-4">
        <div className="mb-6">
          <Link href="/resources" className="text-primary-600 hover:underline flex items-center">
            <span>← Back to Resources</span>
          </Link>
        </div>
        
        <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-3xl font-bold">{resource.name}</h1>
              <span className={`px-3 py-1 text-sm font-bold rounded ${
                resource.type === 'ROOM' ? 'bg-blue-100 text-blue-800' : 
                resource.type === 'LAB' ? 'bg-green-100 text-green-800' : 
                'bg-purple-100 text-purple-800'
              }`}>
                {resource.type}
              </span>
            </div>
            
            <p className="text-gray-700 mb-6">{resource.description}</p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <h2 className="text-xl font-semibold mb-4">Details</h2>
                <div className="bg-gray-50 p-4 rounded-md">
                  <p className="mb-2">
                    <span className="font-medium">Location:</span> {resource.location}
                  </p>
                  <p className="mb-2">
                    <span className="font-medium">Capacity:</span> {resource.capacity}
                  </p>
                  <p className="mb-2">
                    <span className="font-medium">Type:</span> {resource.type}
                  </p>
                </div>
              </div>
              
              <div>
                <h2 className="text-xl font-semibold mb-4">Availability</h2>
                <div className="flex mb-4">
                  {resource.availability.map((day) => (
                    <button 
                      key={day.day}
                      onClick={() => setSelectedDay(day.day)}
                      className={`px-3 py-1 mr-2 text-sm rounded ${
                        selectedDay === day.day 
                          ? 'bg-primary-600 text-white' 
                          : 'bg-gray-200 hover:bg-gray-300'
                      }`}
                    >
                      {day.day}
                    </button>
                  ))}
                </div>
                
                {availabilityForDay ? (
                  <div className="bg-gray-50 p-4 rounded-md">
                    <h3 className="text-lg font-medium mb-2">{selectedDay} Slots</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {availabilityForDay.slots.map((slot) => (
                        <div
                          key={slot}
                          onClick={() => {
                            setSelectedSlot(slot);
                            setShowForm(true);
                          }}
                          className={`p-2 rounded-md border cursor-pointer ${
                            selectedSlot === slot
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-gray-300 hover:bg-gray-100'
                          }`}
                        >
                          {slot}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-50 p-4 rounded-md">
                    <p>No availability for {selectedDay}</p>
                  </div>
                )}
              </div>
            </div>
            
            {showForm && (
              <div className="mt-8 border-t pt-6">
                <h2 className="text-xl font-semibold mb-4">Make a Booking</h2>
                <form onSubmit={handleBookingSubmit} className="max-w-lg">
                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="booking-date">
                      Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={minDate}
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    />
                  </div>
                  <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="booking-slot">
                      Time Slot
                    </label>
                    <input
                      id="booking-slot"
                      type="text"
                      value={selectedSlot}
                      readOnly
                      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 bg-gray-100 leading-tight"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="submit"
                      className="btn-primary"
                    >
                      Book Now
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="text-gray-600 hover:underline"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
