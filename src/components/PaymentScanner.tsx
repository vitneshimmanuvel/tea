import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { X, QrCode, CreditCard, Smartphone, CheckCircle, Scan } from 'lucide-react';

interface PaymentScannerProps {
  onClose: () => void;
  onPaymentComplete: () => void;
}

export const PaymentScanner: React.FC<PaymentScannerProps> = ({ onClose, onPaymentComplete }) => {
  const [scannerActive, setScannerActive] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'wallet'>('upi');
  const [scanning, setScanning] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    setScannerActive(true);
  }, []);

  const handleScan = () => {
    setScanning(true);
    // Simulate realistic QR code scanning with sound effect simulation
    setTimeout(() => {
      setScanning(false);
      setPaymentSuccess(true);
      // Auto-close after showing success
      setTimeout(() => {
        onPaymentComplete();
      }, 2500);
    }, 2500);
  };

  const paymentMethods = [
    { id: 'upi', name: 'UPI', icon: Smartphone, color: 'success' },
    { id: 'card', name: 'Card', icon: CreditCard, color: 'primary' },
    { id: 'wallet', name: 'Wallet', icon: QrCode, color: 'accent' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md">
      <div className="flex items-center justify-center min-h-screen p-4">
        <Card className="w-full max-w-md bg-white/95 backdrop-blur-lg border-0 shadow-2xl animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-xl font-bold text-primary">Payment Scanner</h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          {!paymentSuccess ? (
            <>
              {/* Payment Method Selection */}
              <div className="p-6 space-y-4">
                <h3 className="font-semibold text-primary mb-3">Choose Payment Method</h3>
                <div className="grid grid-cols-3 gap-3">
                  {paymentMethods.map((method) => (
                    <Button
                      key={method.id}
                      variant={paymentMethod === method.id ? 'tea' : 'outline'}
                      className="flex flex-col items-center p-4 h-auto"
                      onClick={() => setPaymentMethod(method.id as any)}
                    >
                      <method.icon className="w-6 h-6 mb-2" />
                      <span className="text-xs">{method.name}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* QR Scanner */}
              <div className="p-6 pt-0">
                <div className="relative bg-black/10 rounded-2xl p-8 text-center">
                  <div className="scanner-frame mx-auto w-48 h-48 flex items-center justify-center">
                    {scanning ? (
                      <div className="animate-spin">
                        <Scan className="w-16 h-16 text-accent" />
                      </div>
                    ) : (
                      <div className="text-center">
                        <QrCode className="w-16 h-16 text-primary mx-auto mb-4" />
                        <p className="text-sm text-muted-foreground">
                          Position QR code within frame
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {/* Scanner Animation Overlay */}
                  {scannerActive && !scanning && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-48 h-48 border-2 border-accent rounded-lg animate-pulse" />
                      <div className="absolute w-48 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent animate-ping" 
                           style={{ 
                             animation: 'scan-line 2s ease-in-out infinite',
                             top: '50%',
                             transform: 'translateY(-50%)'
                           }} />
                    </div>
                  )}
                </div>

                {/* Scan Button */}
                <Button 
                  variant="scanner" 
                  size="xl" 
                  className="w-full mt-6"
                  onClick={handleScan}
                  disabled={scanning}
                >
                  {scanning ? (
                    <>
                      <div className="animate-spin mr-2">
                        <Scan className="w-5 h-5" />
                      </div>
                      Scanning...
                    </>
                  ) : (
                    <>
                      <QrCode className="w-5 h-5 mr-2" />
                      Scan to Pay ₹25
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground mt-3">
                  Secure payment powered by UPI
                </p>
              </div>
            </>
          ) : (
            /* Payment Success */
            <div className="p-8 text-center">
              <div className="mb-6">
                <CheckCircle className="w-20 h-20 text-success mx-auto animate-bounce" />
              </div>
              <h3 className="text-xl font-bold text-success mb-2">Payment Successful!</h3>
              <p className="text-muted-foreground mb-4">
                ₹25 paid successfully via {paymentMethod.toUpperCase()}
              </p>
              <div className="bg-success/10 rounded-xl p-4">
                <p className="text-sm text-success font-medium">
                  🍵 Your tea is being prepared...
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Track your order in real-time
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>

    </div>
  );
};