'use client';

import { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import BookingStepper from '@/components/booking/BookingStepper';
import SeatMap from '@/components/booking/SeatMap';
import PaymentSummary from '@/components/booking/PaymentSummary';
import { useSearchParams } from 'next/navigation';
import { workspaces } from '@/constants/workspaces';
import Link from 'next/link';
import AmenitiesList from '@/components/workspace/AmenitiesList';

export default function BookingPage() {
  const searchParams = useSearchParams();
  const workspaceId = searchParams.get('workspace');
  const workspace = workspaces.find(w => w.id === workspaceId);
  
  const [activeStep, setActiveStep] = useState(0);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState('credit');
  
  if (!workspace) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-medium mb-4">Workspace not found</h1>
          <p className="text-gray-600">Please select a valid workspace to book</p>
        </div>
        <Footer />
      </div>
    );
  }

  const steps = [
    { title: 'Select Seats', description: 'Choose your preferred workspace area' },
    { title: 'Review & Pay', description: 'Confirm your booking details' },
    { title: 'Confirmation', description: 'Your booking is complete!' },
  ];

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BookingStepper 
          activeStep={activeStep} 
          steps={steps} 
          className="mb-12" 
        />
        
        <div className="bg-white rounded-xl shadow-sm p-6">
          {activeStep === 0 && (
            <div>
              <h2 className="text-2xl font-light mb-6">Select Your Seats</h2>
              
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4">{workspace.name}</h3>
                <p className="text-gray-600">{workspace.location}</p>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4 mb-8">
                <SeatMap 
                  seats={workspace.seats} 
                  selectedSeats={selectedSeats}
                  onSelectSeat={(seatId) => {
                    if (selectedSeats.includes(seatId)) {
                      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
                    } else {
                      setSelectedSeats([...selectedSeats, seatId]);
                    }
                  }}
                />
              </div>
              
              <div className="flex justify-between">
                <button
                  onClick={() => window.history.back()}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={selectedSeats.length === 0}
                  className={`px-6 py-2 rounded-lg ${selectedSeats.length === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-amber-500 hover:bg-amber-600 text-white'}`}
                >
                  Continue
                </button>
              </div>
            </div>
          )}
          
          {activeStep === 1 && (
            <div>
              <h2 className="text-2xl font-light mb-6">Review Your Booking</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-2">
                  <div className="bg-gray-50 rounded-lg p-6 mb-6">
                    <h3 className="text-lg font-medium mb-4">Workspace Details</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Workspace</span>
                        <span className="font-medium">{workspace.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Location</span>
                        <span className="font-medium">{workspace.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Selected Seats</span>
                        <span className="font-medium">{selectedSeats.join(', ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date</span>
                        <span className="font-medium">June 15, 2023</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Duration</span>
                        <span className="font-medium">1 day</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-medium mb-4">Payment Method</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          id="credit-card"
                          name="payment"
                          checked={paymentMethod === 'credit'}
                          onChange={() => setPaymentMethod('credit')}
                          className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-gray-300"
                        />
                        <label htmlFor="credit-card" className="text-gray-700">
                          Credit Card
                        </label>
                      </div>
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          id="paypal"
                          name="payment"
                          checked={paymentMethod === 'paypal'}
                          onChange={() => setPaymentMethod('paypal')}
                          className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-gray-300"
                        />
                        <label htmlFor="paypal" className="text-gray-700">
                          PayPal
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <PaymentSummary 
                    price={workspace.price} 
                    seats={selectedSeats.length}
                    onPaymentComplete={handleNext}
                  />
                </div>
              </div>
              
              <div className="flex justify-between">
                <button
                  onClick={handleBack}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Back
                </button>
              </div>
            </div>
          )}
          
          {activeStep === 2 && (
            <div className="text-center py-12">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-6">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-light mb-2">Booking Confirmed!</h2>
              <p className="text-gray-600 mb-8">Your workspace reservation is now confirmed.</p>
              
              <div className="bg-gray-50 rounded-lg p-6 max-w-md mx-auto mb-8">
                <h3 className="text-lg font-medium mb-4">Booking Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Confirmation #</span>
                    <span className="font-medium">WSB-{Math.floor(Math.random() * 1000000)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Workspace</span>
                    <span className="font-medium">{workspace.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date</span>
                    <span className="font-medium">June 15, 2023</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Seats</span>
                    <span className="font-medium">{selectedSeats.join(', ')}</span>
                  </div>
                  <div className="flex justify-between font-medium pt-3 border-t border-gray-200">
                    <span>Total</span>
                    <span>${workspace.price * selectedSeats.length}</span>
                  </div>
                </div>
              </div>
              
              <Link
                href="/dashboard"
                className="inline-block px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg"
              >
                View in Dashboard
              </Link>
            </div>
          )}
        </div>
      </div>
      <AmenitiesList amenities={['Wifi', 'Parking', 'Meeting Rooms']} />
      <Footer />
    </div>
  );
}