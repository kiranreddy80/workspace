import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { workspaces } from '@/constants/workspaces';

export default function DashboardPage() {
  // Mock bookings data
  const bookings = [
    {
      id: 'BK-001',
      workspace: workspaces[0],
      date: '2023-06-15',
      seats: ['A1', 'A2'],
      status: 'confirmed'
    },
    {
      id: 'BK-002',
      workspace: workspaces[1],
      date: '2023-06-20',
      seats: ['B3'],
      status: 'confirmed'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-light text-gray-900 mb-8">Your Dashboard</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-medium mb-4">Upcoming Bookings</h2>
            <div className="space-y-4">
              {bookings.map(booking => (
                <div key={booking.id} className="border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{booking.workspace.name}</h3>
                      <p className="text-sm text-gray-600">{booking.workspace.location}</p>
                    </div>
                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                      {booking.status}
                    </span>
                  </div>
                  <div className="mt-2 text-sm">
                    <p>Date: {booking.date}</p>
                    <p>Seats: {booking.seats.join(', ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-medium mb-4">Favorites</h2>
            <p className="text-gray-600">You haven't saved any favorites yet.</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-medium mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-amber-100 p-2 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium">New booking confirmed</p>
                  <p className="text-xs text-gray-500">Aug 10, 2025</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium">Reminder: Booking tomorrow</p>
                  <p className="text-xs text-gray-500">Aug 14, 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-medium mb-4">Recommended Workspaces</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workspaces.slice(0, 3).map(workspace => (
              <div key={workspace.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-48">
                  <img
                    src={workspace.image}
                    alt={workspace.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium mb-1">{workspace.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{workspace.location}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-amber-500 font-medium">${workspace.price}/day</span>
                    <button className="text-sm text-amber-500 hover:text-amber-600">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}