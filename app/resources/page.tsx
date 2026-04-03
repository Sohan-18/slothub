'use client'

import { useState } from 'react';
import Link from 'next/link';

// Mock data for resources (will be replaced with actual API calls later)
const MOCK_RESOURCES = [
  {
    id: 1,
    name: 'Computer Lab 101',
    description: 'Main computer lab with 30 workstations',
    type: 'LAB',
    capacity: 30,
    location: 'Main Building, Floor 1'
  },
  {
    id: 2,
    name: 'Conference Room A',
    description: 'Small meeting room with projector',
    type: 'ROOM',
    capacity: 10,
    location: 'Admin Building, Floor 2'
  },
  {
    id: 3,
    name: 'Physics Lab',
    description: 'Laboratory with equipment for physics experiments',
    type: 'LAB',
    capacity: 25,
    location: 'Science Building, Floor 3'
  },
  {
    id: 4,
    name: 'Digital Camera',
    description: 'Professional DSLR Camera',
    type: 'EQUIPMENT',
    capacity: 1,
    location: 'Media Center'
  }
];

import NavigationBar from '@/components/NavigationBar';
import Footer from '@/components/Footer';

export default function Resources() {
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filter resources based on type and search term
  const filteredResources = MOCK_RESOURCES.filter(resource => {
    const matchesFilter = filter === 'ALL' || resource.type === filter;
    const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          resource.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });
  
  return (
    <div className="min-h-screen flex flex-col">
      <NavigationBar />
      
      <main className="flex-grow container mx-auto py-8 px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <h1 className="text-3xl font-bold mb-4 md:mb-0">Available Resources</h1>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search resources..."
                className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex">
              <button 
                className={`px-4 py-2 rounded-l-md ${filter === 'ALL' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                onClick={() => setFilter('ALL')}
              >
                All
              </button>
              <button 
                className={`px-4 py-2 ${filter === 'ROOM' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                onClick={() => setFilter('ROOM')}
              >
                Rooms
              </button>
              <button 
                className={`px-4 py-2 ${filter === 'LAB' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                onClick={() => setFilter('LAB')}
              >
                Labs
              </button>
              <button 
                className={`px-4 py-2 rounded-r-md ${filter === 'EQUIPMENT' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                onClick={() => setFilter('EQUIPMENT')}
              >
                Equipment
              </button>
            </div>
          </div>
        </div>
        
        {filteredResources.length === 0 ? (
          <div className="bg-gray-100 p-8 rounded-lg text-center">
            <p className="text-xl text-gray-600">No resources found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((resource) => (
              <div key={resource.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-semibold">{resource.name}</h2>
                  <span className={`px-2 py-1 text-xs font-bold rounded ${
                    resource.type === 'ROOM' ? 'bg-blue-100 text-blue-800' : 
                    resource.type === 'LAB' ? 'bg-green-100 text-green-800' : 
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {resource.type}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{resource.description}</p>
                <div className="mb-4">
                  <p className="text-sm text-gray-500">
                    <span className="font-medium">Location:</span> {resource.location}
                  </p>
                  <p className="text-sm text-gray-500">
                    <span className="font-medium">Capacity:</span> {resource.capacity}
                  </p>
                </div>
                <Link 
                  href={`/resources/${resource.id}`}
                  className="btn-primary w-full text-center block"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}
