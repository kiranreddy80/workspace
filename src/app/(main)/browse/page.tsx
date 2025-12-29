"use client"; // Required for useState and interactivity
import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import WorkspaceCard from '@/components/workspace/WorkspaceCard';
import WorkspaceMap from '@/components/workspace/WorkspaceMap';
import { workspaces } from '@/constants/workspaces';

export default function BrowsePage() {
  const [locationFilter, setLocationFilter] = useState<string>('');
  const [amenitiesFilter, setAmenitiesFilter] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  const filteredWorkspaces = workspaces.filter(space => {
    const matchesLocation = locationFilter ? 
      space.location.toLowerCase().includes(locationFilter.toLowerCase()) : true;
    
    const matchesAmenities = amenitiesFilter.length > 0 ? 
      amenitiesFilter.every(amenity => space.amenities.includes(amenity)) : true;
    
    return matchesLocation && matchesAmenities;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="text-3xl font-light text-gray-900">Available Workspaces</h1>
          
          {/* <div className="flex gap-4">
            <button 
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-lg ${viewMode === 'grid' ? 'bg-amber-500 text-white' : 'bg-white text-gray-700'}`}
            >
              Grid View
            </button>
            <button 
              onClick={() => setViewMode('map')}
              className={`px-4 py-2 rounded-lg ${viewMode === 'map' ? 'bg-amber-500 text-white' : 'bg-white text-gray-700'}`}
            >
              Map View
            </button>
          </div> */}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-lg font-medium mb-4">Filters</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                placeholder="Search by city or area"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-amber-500 focus:border-amber-500"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amenities</label>
              <div className="space-y-2">
                {['WiFi', 'Parking', 'Meeting Rooms', 'Coffee', 'Printers'].map(amenity => (
                  <div key={amenity} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`amenity-${amenity}`}
                      className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-gray-300 rounded"
                      checked={amenitiesFilter.includes(amenity)}
                      onChange={() => {
                        if (amenitiesFilter.includes(amenity)) {
                          setAmenitiesFilter(amenitiesFilter.filter(a => a !== amenity));
                        } else {
                          setAmenitiesFilter([...amenitiesFilter, amenity]);
                        }
                      }}
                    />
                    <label htmlFor={`amenity-${amenity}`} className="ml-2 text-sm text-gray-700">
                      {amenity}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Workspaces */}
          <div className="lg:col-span-3">
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {filteredWorkspaces.map(workspace => (
                  <WorkspaceCard key={workspace.id} workspace={workspace} />
                ))}
              </div>
            ) : (
              <div className="h-[600px] rounded-xl overflow-hidden">
                <WorkspaceMap workspaces={filteredWorkspaces} />
              </div>
            )}
            
            {filteredWorkspaces.length === 0 && (
              <div className="bg-white p-8 rounded-xl shadow-sm text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-2">No workspaces found</h3>
                <p className="text-gray-600">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}