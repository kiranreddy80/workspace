import Link from 'next/link';
import { Workspace } from '@/types/workspace';

interface WorkspaceCardProps {
  workspace: Workspace;
}

export default function WorkspaceCard({ workspace }: WorkspaceCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative h-48">
        <img
          src={workspace.image}
          alt={workspace.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <h3 className="text-white font-medium">{workspace.name}</h3>
          <p className="text-white/80 text-sm">{workspace.location}</p>
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-amber-500 font-medium">${workspace.price}/day</span>
          <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">
            {workspace.available ? 'Available' : 'Booked'}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {workspace.amenities.slice(0, 3).map((amenity, index) => (
            <span key={index} className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
              {amenity}
            </span>
          ))}
        </div>
        <Link
          href={`/workspace/${workspace.id}`}
          className="block w-full text-center py-2 border border-amber-500 text-amber-500 hover:bg-amber-50 rounded-lg transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}