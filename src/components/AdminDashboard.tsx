import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Truck, 
  IndianRupee,
  MapPin,
  Package,
  AlertTriangle,
  Coffee,
  Clock,
  Star,
  ArrowUp,
  ArrowDown,
  Activity
} from 'lucide-react';

export const AdminDashboard = () => {
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month'>('day');

  const fleetData = [
    { id: 'V001', name: 'Tamil Tea Thambi', location: 'Anna Nagar', status: 'active', orders: 12, revenue: 450 },
    { id: 'V002', name: 'Masala Chai Point', location: 'T.Nagar', status: 'active', orders: 8, revenue: 320 },
    { id: 'V003', name: 'Street Side Tea', location: 'Vadapalani', status: 'inactive', orders: 0, revenue: 0 },
    { id: 'V004', name: 'Filter Coffee Co.', location: 'Mylapore', status: 'active', orders: 15, revenue: 580 },
  ];

  const salesData = [
    { name: 'Mon', revenue: 2400, orders: 45 },
    { name: 'Tue', revenue: 3200, orders: 62 },
    { name: 'Wed', revenue: 2800, orders: 53 },
    { name: 'Thu', revenue: 3600, orders: 71 },
    { name: 'Fri', revenue: 4200, orders: 84 },
    { name: 'Sat', revenue: 3800, orders: 76 },
    { name: 'Sun', revenue: 3100, orders: 58 },
  ];

  const productData = [
    { name: 'Tamil Tea', value: 45, color: '#8B4513' },
    { name: 'Filter Coffee', value: 25, color: '#D2691E' },
    { name: 'Special Tea', value: 20, color: '#FF8C00' },
    { name: 'Snacks', value: 10, color: '#FFA500' },
  ];

  const kpiData = {
    totalRevenue: 24500,
    revenueChange: 12.5,
    totalOrders: 432,
    ordersChange: 8.3,
    activeVendors: 15,
    vendorsChange: 2,
    avgDeliveryTime: 8.5,
    timeChange: -1.2,
    customerSatisfaction: 4.8,
    satisfactionChange: 0.2
  };

  const lowStockItems = [
    { vendor: 'Tamil Tea Thambi', item: 'Sugar', level: 15 },
    { vendor: 'Masala Chai Point', item: 'Cups', level: 8 },
    { vendor: 'Filter Coffee Co.', item: 'Milk', level: 12 },
  ];

  const recentTransactions = [
    { id: 'TXN001', vendor: 'Tamil Tea Thambi', amount: 450, time: '2 min ago', status: 'completed' },
    { id: 'TXN002', vendor: 'Filter Coffee Co.', amount: 320, time: '5 min ago', status: 'pending' },
    { id: 'TXN003', vendor: 'Masala Chai Point', amount: 280, time: '8 min ago', status: 'completed' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/30 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-primary">Admin Dashboard</h1>
            <p className="text-muted-foreground">Thambi Tea Network Overview</p>
          </div>
          <div className="flex items-center space-x-3">
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="border border-border rounded-lg px-3 py-2 text-sm"
            >
              <option value="day">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
            <Button variant="tea">
              <Activity className="w-4 h-4 mr-2" />
              Live Analytics
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <Card className="p-6 dashboard-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold text-success">₹{kpiData.totalRevenue.toLocaleString()}</p>
                <div className="flex items-center mt-1 text-xs text-success">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  <span>+{kpiData.revenueChange}%</span>
                </div>
              </div>
              <IndianRupee className="w-8 h-8 text-success" />
            </div>
          </Card>

          <Card className="p-6 dashboard-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold text-primary">{kpiData.totalOrders}</p>
                <div className="flex items-center mt-1 text-xs text-success">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  <span>+{kpiData.ordersChange}%</span>
                </div>
              </div>
              <Package className="w-8 h-8 text-primary" />
            </div>
          </Card>

          <Card className="p-6 dashboard-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Vendors</p>
                <p className="text-2xl font-bold text-accent">{kpiData.activeVendors}</p>
                <div className="flex items-center mt-1 text-xs text-success">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  <span>+{kpiData.vendorsChange}</span>
                </div>
              </div>
              <Truck className="w-8 h-8 text-accent" />
            </div>
          </Card>

          <Card className="p-6 dashboard-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Delivery</p>
                <p className="text-2xl font-bold text-warning">{kpiData.avgDeliveryTime}m</p>
                <div className="flex items-center mt-1 text-xs text-success">
                  <ArrowDown className="w-3 h-3 mr-1" />
                  <span>{kpiData.timeChange}m</span>
                </div>
              </div>
              <Clock className="w-8 h-8 text-warning" />
            </div>
          </Card>

          <Card className="p-6 dashboard-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Satisfaction</p>
                <p className="text-2xl font-bold text-primary">{kpiData.customerSatisfaction}</p>
                <div className="flex items-center mt-1 text-xs text-success">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  <span>+{kpiData.satisfactionChange}</span>
                </div>
              </div>
              <Star className="w-8 h-8 text-primary" />
            </div>
          </Card>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2 p-6 dashboard-card">
          <h3 className="text-lg font-semibold text-primary mb-4">Revenue & Orders Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Product Distribution */}
        <Card className="p-6 dashboard-card">
          <h3 className="text-lg font-semibold text-primary mb-4">Product Sales</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={productData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  dataKey="value"
                >
                  {productData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {productData.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}</span>
                </div>
                <span className="font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Fleet Monitoring */}
        <Card className="p-6 dashboard-card">
          <h3 className="text-lg font-semibold text-primary mb-4">Live Fleet Status</h3>
          <div className="space-y-3">
            {fleetData.map((vendor) => (
              <div key={vendor.id} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    vendor.status === 'active' ? 'bg-success animate-pulse' : 'bg-muted'
                  }`} />
                  <div>
                    <h4 className="font-medium text-primary">{vendor.name}</h4>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3 mr-1" />
                      <span>{vendor.location}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{vendor.orders} orders</p>
                  <p className="text-sm text-success">₹{vendor.revenue}</p>
                </div>
              </div>
            ))}
          </div>
          
          <Button variant="outline" className="w-full mt-4">
            <MapPin className="w-4 h-4 mr-2" />
            View Live Map
          </Button>
        </Card>

        {/* Alerts & Notifications */}
        <div className="space-y-6">
          {/* Low Stock Alerts */}
          <Card className="p-6 dashboard-card">
            <h3 className="text-lg font-semibold text-primary mb-4">Low Stock Alerts</h3>
            <div className="space-y-3">
              {lowStockItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-destructive/10 rounded-lg border-l-4 border-l-destructive">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="w-4 h-4 text-destructive" />
                    <div>
                      <h4 className="font-medium text-primary">{item.vendor}</h4>
                      <p className="text-sm text-muted-foreground">{item.item} - {item.level}% left</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Reorder
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Transactions */}
          <Card className="p-6 dashboard-card">
            <h3 className="text-lg font-semibold text-primary mb-4">Recent Transactions</h3>
            <div className="space-y-3">
              {recentTransactions.map((txn) => (
                <div key={txn.id} className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-primary">{txn.vendor}</h4>
                    <p className="text-sm text-muted-foreground">{txn.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-success">₹{txn.amount}</p>
                    <div className={`text-xs px-2 py-1 rounded-full ${
                      txn.status === 'completed' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                    }`}>
                      {txn.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <Button variant="outline" className="w-full mt-4">
              <TrendingUp className="w-4 h-4 mr-2" />
              View All Transactions
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};