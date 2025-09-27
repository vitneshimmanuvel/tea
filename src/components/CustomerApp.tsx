import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MapPin, Truck, Coffee, Clock, Star, Zap, QrCode } from 'lucide-react';
import teaVendorHero from '@/assets/tea-vendor-hero.jpg';
import teaCartIcon from '@/assets/tea-cart-icon.jpg';
import { PaymentScanner } from './PaymentScanner';
import { OrderCustomization } from './OrderCustomization';
import { LiveTracking } from './LiveTracking';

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

export const CustomerApp = () => {
  const [selectedCart, setSelectedCart] = useState<TeaCart | null>(null);
  const [showScanner, setShowScanner] = useState(false);
  const [showOrder, setShowOrder] = useState(false);
  const [showTracking, setShowTracking] = useState(false);
  const [userLocation, setUserLocation] = useState({ lat: 11.0168, lng: 76.9558 });

  const [teaCarts] = useState<TeaCart[]>([
    {
      id: '1',
      name: 'Thambi-Oru Tea-Dinesh',
      location: { lat: 11.0178, lng: 76.9568 },
      distance: '150m',
      teaLevel: 85,
      rating: 4.8,
      eta: '3 min',
      available: true,
    },
    {
      id: '2', 
      name: 'Thambi-Oru Tea-Mukesh',
      location: { lat: 11.0158, lng: 76.9548 },
      distance: '300m',
      teaLevel: 45,
      rating: 4.6,
      eta: '5 min',
      available: true,
    },
    {
      id: '3',
      name: 'Thambi-Oru Tea-Ravi',
      location: { lat: 11.0148, lng: 76.9578 },
      distance: '450m',
      teaLevel: 10,
      rating: 4.4,
      eta: '8 min',
      available: false,
    },
  ]);

  const handleOrderTea = (cart: TeaCart) => {
    if (!cart.available) return;
    setSelectedCart(cart);
    setShowOrder(true);
  };

  const handlePayment = () => {
    setShowOrder(false);
    setShowScanner(true);
  };

  const handlePaymentComplete = () => {
    setShowScanner(false);
    setShowTracking(true);
  };

  const handleQuickPay = () => {
    // For quick pay, use first available cart
    const availableCart = teaCarts.find(cart => cart.available);
    if (availableCart) {
      setSelectedCart(availableCart);
      setShowScanner(true);
    }
  };

  const getTeaLevelColor = (level: number) => {
    if (level > 70) return 'tea-available';
    if (level > 30) return 'tea-low';
    return 'tea-empty';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/30 relative overflow-hidden">
      {/* Header */}
      <div className="relative z-10 px-4 pt-12 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary">வணக்கம் Thambi!</h1>
            <p className="text-muted-foreground">Find fresh tea near you</p>
          </div>
          <div className="relative">
            <img src={teaCartIcon} alt="Tea Cart" className="w-12 h-12 rounded-xl" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* Professional Live Map View */}
      <div className="relative mx-4 mb-6 h-80 map-container">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-blue-50 to-emerald-50 rounded-2xl overflow-hidden shadow-2xl">
          {/* Realistic Map Grid */}
          <div className="absolute inset-0 opacity-30">
            <div className="w-full h-full bg-gradient-to-br from-slate-200 to-blue-100" />
            {/* Road Network */}
            <div className="absolute inset-0">
              {/* Horizontal Roads */}
              <div className="absolute top-1/4 left-0 right-0 h-2 bg-slate-300 opacity-60" />
              <div className="absolute top-2/4 left-0 right-0 h-3 bg-slate-400 opacity-70" />
              <div className="absolute top-3/4 left-0 right-0 h-2 bg-slate-300 opacity-60" />
              {/* Vertical Roads */}
              <div className="absolute left-1/4 top-0 bottom-0 w-2 bg-slate-300 opacity-60" />
              <div className="absolute left-2/4 top-0 bottom-0 w-3 bg-slate-400 opacity-70" />
              <div className="absolute left-3/4 top-0 bottom-0 w-2 bg-slate-300 opacity-60" />
            </div>
            {/* Buildings */}
            <div className="absolute top-4 left-4 w-6 h-8 bg-slate-300 opacity-40 rounded-sm" />
            <div className="absolute top-6 right-8 w-8 h-6 bg-slate-400 opacity-40 rounded-sm" />
            <div className="absolute bottom-8 left-12 w-5 h-7 bg-slate-300 opacity-40 rounded-sm" />
            <div className="absolute bottom-4 right-4 w-7 h-5 bg-slate-400 opacity-40 rounded-sm" />
          </div>
          
          {/* User Location with Ripple Effect */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-6 h-6 bg-primary rounded-full border-4 border-white shadow-xl animate-pulse" />
            <div className="absolute inset-0 w-6 h-6 bg-primary/30 rounded-full animate-ping" />
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-primary">You</div>
          </div>
          
          {/* Live Tea Carts with Realistic Movement */}
          {teaCarts.map((cart, index) => (
            <div
              key={cart.id}
              className={`absolute transition-all duration-1000 ease-in-out cursor-pointer group ${cart.available ? 'animate-bounce' : 'opacity-50'}`}
              style={{
                left: `${20 + index * 25}%`,
                top: `${25 + index * 20}%`,
                animationDelay: `${index * 0.3}s`,
                transform: `translate(-50%, -50%) rotate(${index * 15}deg)`
              }}
              onClick={() => handleOrderTea(cart)}
            >
              {/* Vehicle Shadow */}
              <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-12 h-4 bg-black/20 rounded-full blur-sm" />
              
              {/* Tea Cart Vehicle */}
              <div className={`w-12 h-12 bg-gradient-to-br ${cart.available ? 'from-orange-400 to-red-500' : 'from-gray-400 to-gray-500'} rounded-xl flex items-center justify-center text-white shadow-2xl transform group-hover:scale-110 transition-all duration-300`}>
                <Truck className="w-6 h-6" />
                {cart.available && (
                  <>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-white animate-pulse" />
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-success/30 rounded-full animate-ping" />
                  </>
                )}
              </div>
              
              {/* Vehicle Name Label */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-xs font-bold text-primary whitespace-nowrap">{cart.name}</div>
                <div className="text-xs text-muted-foreground">{cart.distance} • {cart.eta}</div>
              </div>
              
              {/* Movement Trail */}
              {cart.available && (
                <div className="absolute inset-0 w-12 h-12 border-2 border-primary/30 rounded-xl animate-ping" />
              )}
            </div>
          ))}
          
          {/* Live Tracking Animated Routes */}
          {showTracking && (
            <>
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                <path
                  d="M 50% 50% Q 60% 30% 70% 45%"
                  stroke="url(#routeGradient)"
                  strokeWidth="4"
                  fill="none"
                  className="animate-pulse"
                  strokeDasharray="15,5"
                />
                {/* Animated Route Dots */}
                <circle r="3" fill="hsl(var(--primary))" opacity="0.8" className="animate-ping">
                  <animateMotion dur="3s" repeatCount="indefinite">
                    <mpath href="#routePath"/>
                  </animateMotion>
                </circle>
              </svg>
            </>
          )}
          
          {/* Real-time Traffic Indicators */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
              <div className="flex items-center text-xs">
                <div className="w-2 h-2 bg-success rounded-full mr-2 animate-pulse" />
                <span className="font-medium text-success">Live Traffic: Light</span>
              </div>
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
              <div className="text-xs font-medium text-primary">3 Carts Active</div>
            </div>
          </div>
        </div>
        
        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <Button variant="floating" size="floating">
            <MapPin className="w-5 h-5" />
          </Button>
          <Button variant="floating" size="floating">
            <Zap className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Tea Cart List */}
      <div className="px-4 space-y-3">
        <h2 className="text-lg font-semibold text-primary mb-3">Nearby Tea Carts</h2>
        {teaCarts.map((cart) => (
          <Card key={cart.id} className="p-4 dashboard-card border-l-4 border-l-primary hover:border-l-accent">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                    <Coffee className="w-6 h-6 text-white" />
                  </div>
                  {cart.available && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-white" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-primary">{cart.name}</h3>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>{cart.distance}</span>
                    <Clock className="w-3 h-3 ml-2" />
                    <span>{cart.eta}</span>
                    <Star className="w-3 h-3 ml-2 fill-warning text-warning" />
                    <span>{cart.rating}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end space-y-2">
                {/* Tea Level Indicator */}
                <div className="flex items-center space-x-2">
                  <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-${getTeaLevelColor(cart.teaLevel)} transition-all duration-500`}
                      style={{ width: `${cart.teaLevel}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{cart.teaLevel}%</span>
                </div>
                
                <Button 
                  variant={cart.available ? "tea" : "outline"} 
                  size="sm"
                  disabled={!cart.available}
                  onClick={() => handleOrderTea(cart)}
                >
                  {cart.available ? (
                    <>
                      <Coffee className="w-4 h-4" />
                      Order Tea
                    </>
                  ) : (
                    'Unavailable'
                  )}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <Button 
          variant="scanner" 
          size="xl" 
          onClick={handleQuickPay}
          className="shadow-2xl border-4 border-white/20"
        >
          <QrCode className="w-6 h-6" />
          Quick Pay
        </Button>
      </div>

      {/* Modals */}
      {showOrder && selectedCart && (
        <OrderCustomization 
          cart={selectedCart}
          onClose={() => setShowOrder(false)}
          onProceedToPayment={handlePayment}
        />
      )}
      
      {showScanner && (
        <PaymentScanner 
          onClose={() => setShowScanner(false)}
          onPaymentComplete={handlePaymentComplete}
        />
      )}
      
      {showTracking && selectedCart && (
        <LiveTracking 
          cart={selectedCart}
          onClose={() => setShowTracking(false)}
        />
      )}
    </div>
  );
};