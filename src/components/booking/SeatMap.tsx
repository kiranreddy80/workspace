import { useState } from 'react';
import { motion } from 'framer-motion';

interface Seat {
  id: string;
  type: 'desk' | 'meeting-room' | 'private-office';
  available: boolean;
  bookedBy?: string;
}

interface SeatMapProps {
  seats: Seat[];
  selectedSeats: string[];
  onSelectSeat: (seatId: string) => void;
}

export default function SeatMap({ seats, selectedSeats, onSelectSeat }: SeatMapProps) {
  const [hoveredSeat, setHoveredSeat] = useState<string | null>(null);

  const getSeatColor = (seat: Seat) => {
    if (selectedSeats.includes(seat.id)) return 'bg-amber-500 text-white border-amber-600';
    if (!seat.available) return 'bg-gray-200 border-gray-400 cursor-not-allowed';
    if (hoveredSeat === seat.id) return 'bg-amber-100 border-amber-300';
    return 'bg-white border-gray-300 hover:bg-gray-50';
  };

  const getSeatIcon = (type: string) => {
    switch (type) {
      case 'meeting-room': return '👥';
      case 'private-office': return '🚪';
      default: return '💻';
    }
  };

  const getSeatLabel = (seat: Seat) => {
    if (selectedSeats.includes(seat.id)) return 'Selected';
    if (!seat.available) return 'Booked';
    return 'Available';
  };

  return (
    <div className="relative p-4">
      {/* Seat Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {seats.map((seat) => (
          <motion.button
            key={seat.id}
            whileHover={{ scale: seat.available ? 1.05 : 1 }}
            whileTap={{ scale: seat.available ? 0.95 : 1 }}
            className={`flex flex-col items-center justify-center h-24 w-full border-2 rounded-lg transition-all ${getSeatColor(seat)}`}
            onClick={() => seat.available && onSelectSeat(seat.id)}
            onMouseEnter={() => setHoveredSeat(seat.id)}
            onMouseLeave={() => setHoveredSeat(null)}
            disabled={!seat.available}
            aria-label={`Seat ${seat.id} - ${getSeatLabel(seat)}`}
          >
            <span className="text-2xl mb-1">{getSeatIcon(seat.type)}</span>
            <span className="text-sm font-medium">{seat.id}</span>
            <span className={`text-xs mt-1 ${
              selectedSeats.includes(seat.id) ? 'text-white' : 
              !seat.available ? 'text-gray-600' : 'text-gray-500'
            }`}>
              {getSeatLabel(seat)}
            </span>
          </motion.button>
        ))}
      </div>
      
      {/* Enhanced Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-8 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-amber-500 rounded-sm border border-amber-600"></div>
          <span className="text-sm">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-white rounded-sm border border-gray-300"></div>
          <span className="text-sm">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-gray-200 rounded-sm border border-gray-400"></div>
          <span className="text-sm">Booked</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-2xl">💻</span>
          <span className="text-sm">Desk</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-2xl">👥</span>
          <span className="text-sm">Meeting Room</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-2xl">🚪</span>
          <span className="text-sm">Private Office</span>
        </div>
      </div>
      
      {/* Interactive Tooltip */}
      {hoveredSeat && seats.find(s => s.id === hoveredSeat)?.available && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap shadow-lg"
        >
          Click to select {seats.find(s => s.id === hoveredSeat)?.type.replace('-', ' ')}
        </motion.div>
      )}
      
      {/* Selection Summary */}
      {selectedSeats.length > 0 && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-700 font-medium">
            {selectedSeats.length} seat{selectedSeats.length > 1 ? 's' : ''} selected
          </p>
          <p className="text-sm text-green-600 mt-1">
            {selectedSeats.map(id => seats.find(s => s.id === id)?.id).join(', ')}
          </p>
        </div>
      )}
    </div>
  );
}