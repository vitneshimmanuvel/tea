import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Smartphone, Shield, BarChart3 } from 'lucide-react';
import { CustomerApp } from './CustomerApp';
import { VendorDashboard } from './VendorDashboard';
import { AdminDashboard } from './AdminDashboard';
import teaVendorHero from '@/assets/tea-vendor-hero.jpg';

type AppView = 'home' | 'customer' | 'vendor' | 'admin';

export const AppNavigation = () => {
  const [currentView, setCurrentView] = useState<AppView>('home');

  if (currentView === 'customer') {
    return (
      <div>
        <div className="fixed top-4 left-4 z-20">
          <Button variant="floating" onClick={() => setCurrentView('home')}>
            ← Back
          </Button>
        </div>
        <CustomerApp />
      </div>
    );
  }

  if (currentView === 'vendor') {
    return (
      <div>
        <div className="fixed top-4 left-4 z-20">
          <Button variant="floating" onClick={() => setCurrentView('home')}>
            ← Back
          </Button>
        </div>
        <VendorDashboard />
      </div>
    );
  }

  if (currentView === 'admin') {
    return (
      <div>
        <div className="fixed top-4 left-4 z-20">
          <Button variant="floating" onClick={() => setCurrentView('home')}>
            ← Back
          </Button>
        </div>
        <AdminDashboard />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/10 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <img src={teaVendorHero} alt="Background" className="w-full h-full object-cover" />
      </div>

      {/* Hero Section */}
      <div className="relative z-10 text-center py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center bg-gradient-to-r from-primary to-accent text-white px-6 py-3 rounded-full font-medium text-lg shadow-lg">
              🍵 Thambi – Oru Tea
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6 leading-tight">
            வணக்கம்! <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary-glow bg-clip-text text-transparent">
              Tamil Tea Network
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Experience the future of tea delivery with live tracking, IoT monitoring, 
            and seamless payments. From street to your seat! 🚛☕
          </p>

          {/* App Selection Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Customer App */}
            <Card className="dashboard-card p-8 text-center group cursor-pointer transform transition-all duration-300 hover:scale-105 border-2 hover:border-primary/30"
                  onClick={() => setCurrentView('customer')}>
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-success to-tea-available rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-all duration-300">
                  <Smartphone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">Customer App</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Find nearby tea carts, track your order live, customize your tea, 
                  and pay seamlessly with UPI/cards.
                </p>
              </div>
              
              <div className="space-y-2 text-xs text-muted-foreground mb-6">
                <div className="flex items-center justify-center">
                  <div className="w-2 h-2 bg-success rounded-full mr-2" />
                  <span>Live Map & Tracking</span>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-2 h-2 bg-success rounded-full mr-2" />
                  <span>IoT Tea Level Monitoring</span>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-2 h-2 bg-success rounded-full mr-2" />
                  <span>QR Code Payments</span>
                </div>
              </div>
              
              <Button variant="tea" className="w-full group-hover:shadow-lg">
                Launch Customer App
              </Button>
            </Card>

            {/* Vendor Dashboard */}
            <Card className="dashboard-card p-8 text-center group cursor-pointer transform transition-all duration-300 hover:scale-105 border-2 hover:border-accent/30"
                  onClick={() => setCurrentView('vendor')}>
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-warning rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-all duration-300">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">Vendor Dashboard</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Manage orders, track stock levels, monitor sales, 
                  and update your location in real-time.
                </p>
              </div>
              
              <div className="space-y-2 text-xs text-muted-foreground mb-6">
                <div className="flex items-center justify-center">
                  <div className="w-2 h-2 bg-accent rounded-full mr-2" />
                  <span>Order Management</span>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-2 h-2 bg-accent rounded-full mr-2" />
                  <span>Stock Monitoring</span>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-2 h-2 bg-accent rounded-full mr-2" />
                  <span>Sales Analytics</span>
                </div>
              </div>
              
              <Button variant="scanner" className="w-full group-hover:shadow-lg">
                Open Vendor Panel
              </Button>
            </Card>

            {/* Admin Dashboard */}
            <Card className="dashboard-card p-8 text-center group cursor-pointer transform transition-all duration-300 hover:scale-105 border-2 hover:border-primary/30"
                  onClick={() => setCurrentView('admin')}>
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-glow rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-all duration-300">
                  <BarChart3 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">Admin Dashboard</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Monitor entire fleet, track revenue, manage procurement, 
                  and analyze business performance.
                </p>
              </div>
              
              <div className="space-y-2 text-xs text-muted-foreground mb-6">
                <div className="flex items-center justify-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-2" />
                  <span>Fleet Monitoring</span>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-2" />
                  <span>Revenue Analytics</span>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-2" />
                  <span>Procurement Management</span>
                </div>
              </div>
              
              <Button variant="outline" className="w-full group-hover:shadow-lg group-hover:bg-primary group-hover:text-white">
                Access Admin Panel
              </Button>
            </Card>
          </div>

          {/* Features Highlight */}
          <div className="mt-16 bg-white/50 backdrop-blur-sm rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Key Features</h2>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl mb-2">🗺️</div>
                <h3 className="font-semibold text-primary">Live Tracking</h3>
                <p className="text-sm text-muted-foreground">Real-time location updates</p>
              </div>
              <div>
                <div className="text-3xl mb-2">📊</div>
                <h3 className="font-semibold text-primary">IoT Monitoring</h3>
                <p className="text-sm text-muted-foreground">Smart tea level sensors</p>
              </div>
              <div>
                <div className="text-3xl mb-2">💳</div>
                <h3 className="font-semibold text-primary">Easy Payments</h3>
                <p className="text-sm text-muted-foreground">UPI, cards, digital wallet</p>
              </div>
              <div>
                <div className="text-3xl mb-2">📈</div>
                <h3 className="font-semibold text-primary">Analytics</h3>
                <p className="text-sm text-muted-foreground">Business insights</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};