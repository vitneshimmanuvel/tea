import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { X, MapPin, Clock, Coffee, Phone, MessageCircle, Navigation } from 'lucide-react';

interface TeaCart {
  id: string;
  name: string;
  location: { lat: number; lng: number };
  distance: string;
  teaLevel: number;
  rating: number;
  eta: string;
  available: boolean;
}

interface LiveTrackingProps {
  cart: TeaCart;
  onClose: () => void;
}

export const LiveTracking: React.FC<LiveTrackingProps> = ({ cart, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState(3);
  const [cartPosition, setCartPosition] = useState({ x: 10, y: 80 });

  const trackingSteps = [
    { label: 'Order Confirmed', description: 'Your order has been confirmed', completed: true },
    { label: 'Tea Preparing', description: 'Thambi is preparing your tea', completed: true },
    { label: 'On the Way', description: 'Tea cart is moving to your location', completed: currentStep >= 2 },
    { label: 'Delivered', description: 'Enjoy your fresh tea!', completed: currentStep >= 3 },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (currentStep < 3) {
        setCurrentStep(prev => prev + 1);
        setEstimatedTime(prev => Math.max(0, prev - 1));
      }
      
      // Animate cart movement
      setCartPosition(prev => ({
        x: Math.min(90, prev.x + 2),
        y: Math.max(10, prev.y - 1.5)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, [currentStep]);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <div className="flex items-center justify-center min-h-screen p-4">
        <Card className="w-full max-w-md bg-white border-0 shadow-2xl max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-success to-tea-available text-white">
            <div>
              <h2 className="text-xl font-bold">Live Tracking</h2>
              <p className="text-sm opacity-90">Order #TEA2024001</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/20">
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {/* Professional Live Tracking Map */}
            <div className="relative h-64 bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 m-4 rounded-2xl overflow-hidden shadow-2xl">
              {/* Realistic Map Grid with Roads */}
              <div className="absolute inset-0 opacity-40">
                <div className="w-full h-full bg-gradient-to-br from-slate-100 to-blue-100" />
                {/* Road Network */}
                <div className="absolute inset-0">
                  {/* Main Highway */}
                  <div className="absolute top-1/2 left-0 right-0 h-4 bg-slate-300 opacity-80 transform -rotate-12" />
                  {/* Side Roads */}
                  <div className="absolute top-1/3 left-0 right-0 h-2 bg-slate-200 opacity-60" />
                  <div className="absolute top-2/3 left-0 right-0 h-2 bg-slate-200 opacity-60" />
                  <div className="absolute left-1/3 top-0 bottom-0 w-2 bg-slate-200 opacity-60" />
                  <div className="absolute left-2/3 top-0 bottom-0 w-2 bg-slate-200 opacity-60" />
                </div>
                {/* Buildings and Landmarks */}
                <div className="absolute top-4 left-6 w-8 h-10 bg-slate-300 opacity-50 rounded-sm shadow-sm" />
                <div className="absolute top-8 right-8 w-6 h-8 bg-slate-400 opacity-50 rounded-sm shadow-sm" />
                <div className="absolute bottom-12 left-8 w-7 h-6 bg-emerald-300 opacity-50 rounded-sm shadow-sm" />
                <div className="absolute bottom-6 right-6 w-5 h-9 bg-slate-300 opacity-50 rounded-sm shadow-sm" />
              </div>
              
              {/* User Location with Enhanced Animation */}
              <div className="absolute bottom-6 right-6">
                <div className="relative">
                  <div className="w-5 h-5 bg-primary rounded-full border-4 border-white shadow-xl animate-pulse z-10 relative" />
                  <div className="absolute inset-0 w-5 h-5 bg-primary/40 rounded-full animate-ping" />
                  <div className="absolute inset-0 w-5 h-5 bg-primary/20 rounded-full animate-ping animation-delay-75" />
                </div>
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-primary font-bold bg-white/90 px-2 py-1 rounded shadow-lg">
                  You
                </div>
              </div>
              
              {/* Tea Cart Vehicle with Realistic Movement */}
              <div 
                className="absolute w-16 h-16 transition-all duration-2000 ease-in-out z-20"
                style={{ 
                  left: `${cartPosition.x}%`, 
                  top: `${cartPosition.y}%`,
                  transform: `translate(-50%, -50%) rotate(${cartPosition.x * 0.5}deg)`
                }}
              >
                {/* Vehicle Shadow */}
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-14 h-6 bg-black/30 rounded-full blur-sm" />
                
                {/* Tea Cart Body */}
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 via-red-500 to-red-600 rounded-2xl flex items-center justify-center text-white shadow-2xl border-4 border-white">
                    <Coffee className="w-8 h-8" />
                    {/* Active Status Indicator */}
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-success rounded-full border-3 border-white animate-pulse shadow-lg" />
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-success/30 rounded-full animate-ping" />
                  </div>
                  
                  {/* Vehicle Name */}
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1 shadow-xl">
                    <div className="text-xs font-bold text-primary whitespace-nowrap">{cart.name}</div>
                  </div>
                  
                  {/* Movement Trail Effect */}
                  <div className="absolute inset-0 w-16 h-16 border-3 border-primary/40 rounded-2xl animate-ping" />
                </div>
              </div>
              
              {/* Dynamic Route Path with Animation */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <linearGradient id="routeGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="hsl(var(--success))" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                <path
                  d={`M ${cartPosition.x * 2.5} ${cartPosition.y * 2.5} Q 280 120 320 220`}
                  stroke="url(#routeGlow)"
                  strokeWidth="4"
                  fill="none"
                  className="animate-pulse"
                  strokeDasharray="12,8"
                />
                {/* Route Progress Indicator */}
                <circle r="4" fill="hsl(var(--primary))" opacity="0.9">
                  <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1.5s" repeatCount="indefinite" />
                </circle>
              </svg>
              
              {/* Enhanced Distance and ETA Info */}
              <div className="absolute top-4 left-4 space-y-2">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-xl border border-white/50">
                  <div className="flex items-center text-sm text-primary font-bold">
                    <Navigation className="w-4 h-4 mr-2 animate-spin" />
                    <span>{Math.max(50, 150 - cartPosition.x)}m away</span>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-success/90 to-primary/90 backdrop-blur-sm rounded-xl p-3 shadow-xl text-white">
                  <div className="flex items-center text-sm font-bold">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>ETA: {estimatedTime} min</span>
                  </div>
                </div>
              </div>
              
              {/* Live Status Indicators */}
              <div className="absolute top-4 right-4 space-y-2">
                <div className="bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
                  <div className="flex items-center text-xs">
                    <div className="w-2 h-2 bg-success rounded-full mr-2 animate-pulse" />
                    <span className="font-medium text-success">Live Tracking</span>
                  </div>
                </div>
                <div className="bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
                  <div className="text-xs font-bold text-primary">Order #TEA2024001</div>
                </div>
              </div>
            </div>

            {/* ETA Banner */}
            <div className="mx-4 mb-4 bg-gradient-to-r from-accent/20 to-primary/20 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-primary">{estimatedTime} min</div>
              <div className="text-sm text-muted-foreground">Estimated arrival time</div>
            </div>

            {/* Tracking Steps */}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-primary mb-4">Order Status</h3>
              <div className="space-y-4">
                {trackingSteps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      step.completed 
                        ? 'bg-success text-white' 
                        : index === currentStep 
                          ? 'bg-accent text-white animate-pulse' 
                          : 'bg-muted text-muted-foreground'
                    }`}>
                      {step.completed ? (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      ) : (
                        <div className="w-2 h-2 bg-current rounded-full" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-medium ${step.completed ? 'text-success' : 'text-muted-foreground'}`}>
                        {step.label}
                      </h4>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                      {index === currentStep && (
                        <div className="flex items-center mt-1 text-xs text-accent">
                          <div className="w-2 h-2 bg-accent rounded-full mr-2 animate-pulse" />
                          In progress...
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vendor Info */}
            <div className="m-4 bg-secondary/30 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-primary">{cart.name}</h4>
                  <p className="text-sm text-muted-foreground">Your tea vendor</p>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="icon">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Order Details */}
            <div className="m-4 bg-card rounded-xl p-4 border">
              <h4 className="font-medium text-primary mb-3">Order Summary</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Special Tea × 1</span>
                  <span>₹25</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Custom: Medium sugar, Full milk
                </div>
                <div className="border-t pt-2 flex justify-between font-medium">
                  <span>Total Paid</span>
                  <span className="text-success">₹25</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-4 border-t bg-white">
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" size="lg">
                <MapPin className="w-4 h-4 mr-2" />
                Share Location
              </Button>
              <Button variant="success" size="lg">
                <Phone className="w-4 h-4 mr-2" />
                Call Vendor
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};