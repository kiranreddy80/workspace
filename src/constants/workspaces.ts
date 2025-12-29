// constants/workspaces.ts
import { Workspace } from '@/types/workspace';

export const workspaces: Workspace[] = [
  {
    id: 'ws-001',
    name: 'Premium Downtown Office',
    location: 'New York, NY',
    description: 'Modern workspace in Manhattan',
    image: '/images/workspace-1.jpg',
    type: 'Private Office',
    capacity: 10,
    sqft: 1200,
    price: 250,
    available: true,
    amenities: ['WiFi', 'Parking', 'Meeting Rooms', 'Coffee'],
    seats: [10]
  },
   {
    id: 'ws-002',
    name: 'Satellite Workspace',
    location: 'Madhapur, Hyderabad',
    description: 'Modern workspace in Manhattan',
    image: '/images/workspace-2.jpg',
    type: 'Private Office',
    capacity: 30,
    sqft: 1900,
    price: 950,
    available: true,
    amenities: ['WiFi', 'Parking', 'Meeting Rooms', 'Coffee', 'Printers'],
    seats: [10]
  },
   {
    id: 'ws-003',
    name: 'Tech Hub',
    location: 'kondapur, hyderabad',
    description: 'Modern workspace in Manhattan',
    image: '/images/workspace-3.jpg',
    type: 'Private Office',
    capacity: 80,
    sqft: 4200,
    price: 1150,
    available: true,
    amenities: ['WiFi', 'Parking',  'Coffee'],
    seats: [10]
  },
   {
    id: 'ws-004',
    name: 'Creative Loft',
    location: 'marthalli, bengaluru',
    description: 'Modern workspace in Manhattan',
    image: '/images/workspace-4.jpg',
    type: 'Private Office',
    capacity:45,
    sqft: 1900,
    price: 650,
    available: false,
    amenities: ['WiFi', 'Parking','conference', 'Meeting Rooms', 'Coffee'],
    seats: [10]
  },
  // Add more workspaces as needed
];