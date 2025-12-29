export interface Workspace {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  type: string;
  capacity: number;
  sqft: number;
  price: number;
  available: boolean;
  amenities: string[];
}