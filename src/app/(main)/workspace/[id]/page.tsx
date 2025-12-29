import { notFound } from 'next/navigation';
import { workspaces } from '@/constants/workspaces';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import AmenitiesList from '@/components/workspace/AmenitiesList';
import Image from 'next/image';
import Link from 'next/link';

export default function WorkspaceDetailPage({ params }: { params: { id: string } }) {
  const workspace = workspaces.find(w => w.id === params.id);
  
  if (!workspace) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <Link href="/browse" className="text-amber-500 hover:text-amber-600 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to listings
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
              <div className="relative h-96 w-full">
                <Image
                  src={workspace.image}
                  alt={workspace.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h1 className="text-3xl font-light text-gray-900 mb-4">{workspace.name}</h1>
              <div className="flex items-center gap-2 text-gray-600 mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span>{workspace.location}</span>
              </div>
              
              <p className="text-gray-700 mb-6">{workspace.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Workspace Type</p>
                  <p className="font-medium">{workspace.type}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Capacity</p>
                  <p className="font-medium">{workspace.capacity} people</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Square Footage</p>
                  <p className="font-medium">{workspace.sqft} sq ft</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Daily Rate</p>
                  <p className="font-medium">${workspace.price}/day</p>
                </div>
              </div>
              
              <AmenitiesList amenities={workspace.amenities} />
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
              <h2 className="text-xl font-medium mb-4">Book This Workspace</h2>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-amber-500 focus:border-amber-500">
                  <option>1 day</option>
                  <option>1 week</option>
                  <option>1 month</option>
                </select>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of People</label>
                <input
                  type="number"
                  min="1"
                  max={workspace.capacity}
                  defaultValue="1"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
              
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">${workspace.price} x 1 day</span>
                  <span className="font-medium">${workspace.price}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Service fee</span>
                  <span className="font-medium">150</span>
                </div>
                <div className="flex justify-between text-lg font-medium pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span>${workspace.price + 15}</span>
                </div>
              </div>
              
              <Link
                href={`/booking?workspace=${workspace.id}`}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-medium text-center block transition-colors"
              >
                Continue to Book
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}