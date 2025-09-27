import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Bell, 
  MapPin, 
  Coffee, 
  TrendingUp, 
  Package, 
  AlertTriangle,
  CheckCircle,
  Clock,
  IndianRupee,
  Users,
  Droplets,
  Milk,
  Cookie
} from 'lucide-react';

interface Order {
  id: string;
  customerName: string;
  items: string[];
  amount: number;
  status: 'pending' | 'accepted' | 'preparing' | 'ready' | 'completed';
  timestamp: Date;
  location: string;
}

export const VendorDashboard = () => {
  const [currentLocation, setCurrentLocation] = useState('Anna Nagar, Chennai');
  const [isOnline, setIsOnline] = useState(true);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD001',
      customerName: 'Priya S.',
      items: ['Special Tea', 'Biscuits'],
      amount: 35,
      status: 'pending',
      timestamp: new Date(),
      location: '200m away'
    },
    {
      id: 'ORD002',
      customerName: 'Raj Kumar',
      items: ['Filter Coffee'],
      amount: 20,
      status: 'preparing',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      location: '150m away'
    }
  ]);

  const [stockLevels] = useState({
    tea: 85,
    coffee: 70,
    milk: 60,
    sugar: 40,
    cups: 25,
    biscuits: 80
  });

  const [todayStats] = useState({
    revenue: 2350,
    orders: 47,
    customers: 35,
    avgRating: 4.8
  });

  const handleOrderAction = (orderId: string, action: 'accept' | 'reject') => {
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status: action === 'accept' ? 'accepted' : 'completed' }
        : order
    ));
  };

  const getStockColor = (level: number) => {
    if (level > 50) return 'tea-available';
    if (level > 20) return 'tea-low';
    return 'tea-empty';
  };

  const getStockIcon = (item: string) => {
    switch (item) {
      case 'tea': return Coffee;
      case 'coffee': return Coffee;
      case 'milk': return Milk;
      case 'sugar': return Package;
      case 'cups': return Package;
      case 'biscuits': return Cookie;
      default: return Package;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/30 p-4">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-primary">Vendor Dashboard</h1>
            <p className="text-muted-foreground">Tamil Tea Thambi</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button 
              variant={isOnline ? 'success' : 'outline'} 
              onClick={() => setIsOnline(!isOnline)}
              className="font-medium"
            >
              <div className={`w-2 h-2 rounded-full mr-2 ${isOnline ? 'bg-white' : 'bg-success'}`} />
              {isOnline ? 'Online' : 'Offline'}
            </Button>
            <Button variant="outline" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        <Card className="p-4 bg-gradient-to-r from-primary to-accent text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Current Location</p>
              <div className="flex items-center mt-1">
                <MapPin className="w-4 h-4 mr-2" />
                <span className="font-medium">{currentLocation}</span>
              </div>
            </div>
            <Button variant="ghost" className="text-white border-white/20 hover:bg-white/20">
              Update Location
            </Button>
          </div>
        </Card>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="p-4 dashboard-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Revenue</p>
              <p className="text-xl font-bold text-success">₹{todayStats.revenue}</p>
            </div>
            <IndianRupee className="w-8 h-8 text-success" />
          </div>
        </Card>
        
        <Card className="p-4 dashboard-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Orders</p>
              <p className="text-xl font-bold text-primary">{todayStats.orders}</p>
            </div>
            <Package className="w-8 h-8 text-primary" />
          </div>
        </Card>
        
        <Card className="p-4 dashboard-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Customers</p>
              <p className="text-xl font-bold text-accent">{todayStats.customers}</p>
            </div>
            <Users className="w-8 h-8 text-accent" />
          </div>
        </Card>
        
        <Card className="p-4 dashboard-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Rating</p>
              <p className="text-xl font-bold text-warning">{todayStats.avgRating}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-warning" />
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Active Orders */}
        <div>
          <h2 className="text-lg font-semibold text-primary mb-4">Active Orders</h2>
          <div className="space-y-3">
            {orders.filter(order => order.status !== 'completed').map((order) => (
              <Card key={order.id} className="p-4 dashboard-card">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-primary">{order.customerName}</h3>
                    <p className="text-sm text-muted-foreground">{order.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-success">₹{order.amount}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(order.timestamp).toLocaleTimeString('en-IN', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </p>
                  </div>
                </div>
                
                <div className="mb-3">
                  <p className="text-sm text-muted-foreground mb-1">Items:</p>
                  <p className="text-sm">{order.items.join(', ')}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    order.status === 'pending' ? 'bg-warning/20 text-warning' :
                    order.status === 'accepted' ? 'bg-accent/20 text-accent' :
                    order.status === 'preparing' ? 'bg-primary/20 text-primary' :
                    'bg-success/20 text-success'
                  }`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </div>
                  
                  {order.status === 'pending' && (
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleOrderAction(order.id, 'reject')}
                      >
                        Reject
                      </Button>
                      <Button 
                        variant="success" 
                        size="sm"
                        onClick={() => handleOrderAction(order.id, 'accept')}
                      >
                        Accept
                      </Button>
                    </div>
                  )}
                  
                  {order.status === 'accepted' && (
                    <Button variant="tea" size="sm">
                      <Clock className="w-4 h-4 mr-1" />
                      Start Preparing
                    </Button>
                  )}
                  
                  {order.status === 'preparing' && (
                    <Button variant="success" size="sm">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Mark Ready
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Stock Monitoring */}
        <div>
          <h2 className="text-lg font-semibold text-primary mb-4">Stock Levels</h2>
          <div className="space-y-3">
            {Object.entries(stockLevels).map(([item, level]) => {
              const Icon = getStockIcon(item);
              const isLow = level <= 20;
              
              return (
                <Card key={item} className={`p-4 dashboard-card ${isLow ? 'border-l-4 border-l-destructive' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${isLow ? 'bg-destructive/20' : 'bg-primary/20'}`}>
                        <Icon className={`w-5 h-5 ${isLow ? 'text-destructive' : 'text-primary'}`} />
                      </div>
                      <div>
                        <h3 className="font-medium text-primary capitalize">{item}</h3>
                        <p className="text-sm text-muted-foreground">{level}% remaining</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      {isLow && (
                        <div className="flex items-center text-destructive mb-1">
                          <AlertTriangle className="w-4 h-4 mr-1" />
                          <span className="text-xs font-medium">Low Stock</span>
                        </div>
                      )}
                      <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-${getStockColor(level)} transition-all duration-500`}
                          style={{ width: `${level}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  {isLow && (
                    <Button variant="outline" size="sm" className="w-full mt-3">
                      <Package className="w-4 h-4 mr-2" />
                      Reorder {item}
                    </Button>
                  )}
                </Card>
              );
            })}
          </div>

          {/* Quick Actions */}
          <Card className="p-4 dashboard-card mt-4">
            <h3 className="font-medium text-primary mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="tea" size="sm">
                <Package className="w-4 h-4 mr-2" />
                Bulk Reorder
              </Button>
              <Button variant="outline" size="sm">
                <TrendingUp className="w-4 h-4 mr-2" />
                Sales Report
              </Button>
              <Button variant="outline" size="sm">
                <MapPin className="w-4 h-4 mr-2" />
                Route Plan
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};