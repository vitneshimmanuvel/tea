import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { X, Coffee, Plus, Minus, Star } from 'lucide-react';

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

interface OrderCustomizationProps {
  cart: TeaCart;
  onClose: () => void;
  onProceedToPayment: () => void;
}

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  icon: string;
}

export const OrderCustomization: React.FC<OrderCustomizationProps> = ({ 
  cart, 
  onClose, 
  onProceedToPayment 
}) => {
  const [selectedItems, setSelectedItems] = useState<{[key: string]: number}>({});
  const [customization, setCustomization] = useState({
    sugar: 'medium',
    milk: 'full',
    size: 'regular'
  });

  const menuItems: MenuItem[] = [
    { id: 'tea', name: 'Tamil Tea', price: 15, description: 'Strong black tea with spices', icon: '🍵' },
    { id: 'coffee', name: 'Filter Coffee', price: 20, description: 'South Indian filter coffee', icon: '☕' },
    { id: 'special', name: 'Special Tea', price: 25, description: 'Premium tea with extra flavors', icon: '🫖' },
    { id: 'biscuits', name: 'Tea Biscuits', price: 10, description: 'Crispy tea-time biscuits', icon: '🍪' },
    { id: 'samosa', name: 'Mini Samosa', price: 15, description: 'Fried snack with filling', icon: '🥟' },
    { id: 'vada', name: 'Medu Vada', price: 18, description: 'South Indian fried donut', icon: '🍩' },
  ];

  const updateQuantity = (itemId: string, change: number) => {
    setSelectedItems(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change)
    }));
  };

  const getTotalPrice = () => {
    return Object.entries(selectedItems).reduce((total, [itemId, quantity]) => {
      const item = menuItems.find(i => i.id === itemId);
      return total + (item ? item.price * quantity : 0);
    }, 0);
  };

  const getTotalItems = () => {
    return Object.values(selectedItems).reduce((total, quantity) => total + quantity, 0);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <div className="flex items-end justify-center min-h-screen p-4">
        <Card className="w-full max-w-md bg-white rounded-t-3xl border-0 shadow-2xl max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-primary to-accent text-white">
            <div>
              <h2 className="text-xl font-bold">{cart.name}</h2>
              <div className="flex items-center mt-1">
                <Star className="w-4 h-4 fill-warning text-warning mr-1" />
                <span className="text-sm">{cart.rating} • {cart.eta} away</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/20">
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {/* Tea Level Status */}
            <div className="p-4 bg-gradient-to-r from-secondary to-background">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-primary">Tea Level</span>
                <span className="text-sm text-muted-foreground">{cart.teaLevel}% available</span>
              </div>
              <div className="w-full h-3 bg-muted rounded-full mt-2 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-tea-available to-success transition-all duration-500"
                  style={{ width: `${cart.teaLevel}%` }}
                />
              </div>
            </div>

            {/* Menu Items */}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-primary mb-4">Menu</h3>
              <div className="space-y-3">
                {menuItems.map((item) => (
                  <div key={item.id} className="bg-card rounded-xl p-4 border dashboard-card">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{item.icon}</div>
                        <div>
                          <h4 className="font-medium text-primary">{item.name}</h4>
                          <p className="text-xs text-muted-foreground">{item.description}</p>
                          <p className="text-sm font-medium text-accent">₹{item.price}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="outline" 
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, -1)}
                          disabled={!selectedItems[item.id]}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium">
                          {selectedItems[item.id] || 0}
                        </span>
                        <Button 
                          variant="tea" 
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customization */}
            <div className="p-4 bg-secondary/30">
              <h3 className="text-lg font-semibold text-primary mb-4">Customize Your Tea</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-primary">Sugar Level</label>
                  <div className="flex gap-2 mt-2">
                    {['no', 'less', 'medium', 'extra'].map((level) => (
                      <Button
                        key={level}
                        variant={customization.sugar === level ? 'tea' : 'outline'}
                        size="sm"
                        className="flex-1 capitalize"
                        onClick={() => setCustomization(prev => ({ ...prev, sugar: level }))}
                      >
                        {level}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-primary">Milk</label>
                  <div className="flex gap-2 mt-2">
                    {['no milk', 'less', 'full', 'extra'].map((level) => (
                      <Button
                        key={level}
                        variant={customization.milk === level ? 'tea' : 'outline'}
                        size="sm"
                        className="flex-1 capitalize"
                        onClick={() => setCustomization(prev => ({ ...prev, milk: level }))}
                      >
                        {level === 'no milk' ? 'No Milk' : level}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary & Checkout */}
          {getTotalItems() > 0 && (
            <div className="p-4 border-t bg-white">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-semibold text-primary">Total: ₹{getTotalPrice()}</p>
                  <p className="text-sm text-muted-foreground">{getTotalItems()} items</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Ready in</p>
                  <p className="font-medium text-primary">{cart.eta}</p>
                </div>
              </div>
              
              <Button 
                variant="tea" 
                size="xl" 
                className="w-full animate-pulse hover:animate-none"
                onClick={onProceedToPayment}
                disabled={getTotalItems() === 0}
              >
                <Coffee className="w-5 h-5 mr-2" />
                Proceed to Payment • ₹{getTotalPrice()}
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};