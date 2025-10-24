
'use client';
import { useEffect, useRef, useState } from 'react';

export default function CheckoutPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  const [currentStep, setCurrentStep] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 15
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    type Particle = {
      x: number;
      y: number;
      radius: number;
      speedX: number;
      speedY: number;
      opacity: number;
    };

    const particles: Particle[] = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        speedX: Math.random() * 0.5 - 0.25,
        speedY: Math.random() * 0.5 - 0.25,
        opacity: Math.random() * 0.5 + 0.2
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((particle: Particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(217, 119, 6, ${particle.opacity})`;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const steps = [
    { number: 1, title: 'Shipping', icon: '📦' },
    { number: 2, title: 'Payment', icon: '💳' },
    { number: 3, title: 'Review', icon: '✓' }
  ];

  return (
    <main className="min-h-screen bg-black flex flex-col items-center py-16 px-4 relative overflow-hidden">
      {/* Animated Particle Background */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-30" />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950/70 via-black to-rose-950/50 pointer-events-none" />
      
      {/* Animated Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-600/15 rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '5s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-rose-600/15 rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '6s', animationDelay: '2s' }} />

      {/* Decorative Elements */}
      <div className="absolute top-32 right-24 text-amber-600/10 text-8xl animate-float" 
           style={{ animationDuration: '4s' }}>🔒</div>
      <div className="absolute bottom-40 left-20 text-amber-600/10 text-7xl animate-float" 
           style={{ animationDuration: '5s', animationDelay: '1s' }}>✦</div>

      {/* Page Title */}
      <div className="relative mb-8 z-10">
        <h2 
          className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 mb-3"
          style={{
            textShadow: '0 0 40px rgba(251, 191, 36, 0.4)',
            animation: 'fadeInUp 0.8s ease-out',
            transform: `perspective(1000px) rotateX(${mousePosition.y * 0.05}deg) rotateY(${mousePosition.x * 0.05}deg)`
          }}
        >
          Secure Checkout
        </h2>
        <div className="h-1 w-40 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto rounded-full" />
      </div>

      {/* Progress Steps */}
      <div className="relative z-10 max-w-2xl w-full mb-8" style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}>
        <div className="flex justify-between items-center">
          {steps.map((step, idx) => (
            <div key={step.number} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div 
                  className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl border-4 transition-all duration-500 ${
                    currentStep >= step.number 
                      ? 'bg-gradient-to-br from-amber-600 to-amber-700 border-amber-400 scale-110' 
                      : 'bg-amber-900/30 border-amber-500/30'
                  }`}
                  style={{
                    boxShadow: currentStep >= step.number ? '0 0 30px rgba(251, 191, 36, 0.5)' : 'none'
                  }}
                >
                  {step.icon}
                </div>
                <div className={`mt-2 text-sm font-semibold transition-colors ${
                  currentStep >= step.number ? 'text-amber-300' : 'text-amber-200/40'
                }`}>
                  {step.title}
                </div>
              </div>
              {idx < steps.length - 1 && (
                <div className={`h-1 flex-1 mx-2 rounded-full transition-all duration-500 ${
                  currentStep > step.number 
                    ? 'bg-gradient-to-r from-amber-600 to-amber-500' 
                    : 'bg-amber-500/20'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-6xl w-full grid lg:grid-cols-3 gap-8">
        {/* Main Form Section */}
        <div className="lg:col-span-2">
          <div 
            className="bg-gradient-to-br from-amber-950/40 via-black/60 to-rose-950/40 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-amber-500/20"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.3s both' }}
          >
            {/* Shimmer Effect */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent animate-shimmer" 
                   style={{ backgroundSize: '200% 100%' }} />
            </div>

            <div className="relative z-10 space-y-8">
              {/* Shipping Information */}
              <div>
                <h3 className="text-2xl font-bold text-amber-300 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📦</span>
                  Shipping Information
                </h3>
                
                <div className="space-y-5">
                  <div className="group">
                    <label className="block text-amber-200 font-semibold mb-2 text-sm">Full Name *</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-black/30 border border-amber-500/30 rounded-xl text-amber-100 placeholder-amber-200/30 focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                      placeholder="Enter your full name"
                      required 
                    />
                  </div>

                  <div className="group">
                    <label className="block text-amber-200 font-semibold mb-2 text-sm">Email Address *</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-black/30 border border-amber-500/30 rounded-xl text-amber-100 placeholder-amber-200/30 focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                      placeholder="your@email.com"
                      required 
                    />
                  </div>

                  <div className="group">
                    <label className="block text-amber-200 font-semibold mb-2 text-sm">Shipping Address *</label>
                    <input 
                      type="text" 
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-black/30 border border-amber-500/30 rounded-xl text-amber-100 placeholder-amber-200/30 focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                      placeholder="Street address"
                      required 
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="group">
                      <label className="block text-amber-200 font-semibold mb-2 text-sm">City *</label>
                      <input 
                        type="text" 
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-black/30 border border-amber-500/30 rounded-xl text-amber-100 placeholder-amber-200/30 focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                        placeholder="City"
                        required 
                      />
                    </div>
                    <div className="group">
                      <label className="block text-amber-200 font-semibold mb-2 text-sm">ZIP Code *</label>
                      <input 
                        type="text" 
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-black/30 border border-amber-500/30 rounded-xl text-amber-100 placeholder-amber-200/30 focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                        placeholder="ZIP"
                        required 
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

              {/* Payment Information */}
              <div>
                <h3 className="text-2xl font-bold text-amber-300 mb-6 flex items-center gap-3">
                  <span className="text-3xl">💳</span>
                  Payment Details
                </h3>
                
                <div className="space-y-5">
                  <div className="group">
                    <label className="block text-amber-200 font-semibold mb-2 text-sm">Card Number *</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-black/30 border border-amber-500/30 rounded-xl text-amber-100 placeholder-amber-200/30 focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        required 
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2">
                        <div className="w-8 h-6 bg-gradient-to-br from-blue-600 to-blue-800 rounded"></div>
                        <div className="w-8 h-6 bg-gradient-to-br from-red-600 to-orange-600 rounded"></div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="group">
                      <label className="block text-amber-200 font-semibold mb-2 text-sm">Expiry Date *</label>
                      <input 
                        type="text" 
                        name="expiry"
                        value={formData.expiry}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-black/30 border border-amber-500/30 rounded-xl text-amber-100 placeholder-amber-200/30 focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                        placeholder="MM/YY"
                        maxLength={5}
                        required 
                      />
                    </div>
                    <div className="group">
                      <label className="block text-amber-200 font-semibold mb-2 text-sm">CVV *</label>
                      <input 
                        type="text" 
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-black/30 border border-amber-500/30 rounded-xl text-amber-100 placeholder-amber-200/30 focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                        placeholder="123"
                        maxLength={4}
                        required 
                      />
                    </div>
                  </div>

                  {/* Security Notice */}
                  <div className="bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-500/30 rounded-xl p-4 flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <div className="text-green-300 font-semibold text-sm mb-1">Secure Payment</div>
                      <div className="text-green-200/70 text-xs">Your payment information is encrypted with 256-bit SSL technology</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div 
            className="bg-gradient-to-br from-amber-950/50 via-black/70 to-rose-950/50 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 border border-amber-500/30 sticky top-24"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.4s both' }}
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-600/10 to-rose-600/10 rounded-3xl blur-xl" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-amber-300 mb-6 pb-4 border-b border-amber-500/30">
                Order Summary
              </h3>

              {/* Product Preview */}
              <div className="mb-6 bg-amber-900/20 rounded-xl p-4 border border-amber-500/20">
                <div className="flex items-center gap-4 mb-3">
                  <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/30 to-rose-500/30 rounded-full blur-lg" />
                    <img 
                      src="/globe.svg" 
                      alt="Product"
                      className="w-16 h-16 rounded-full border-2 border-amber-300/40 relative"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-amber-200 font-semibold text-sm mb-1 truncate">Valley of the Kings Tomb Dust</div>
                    <div className="text-amber-200/60 text-xs">Qty: 1</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-amber-200/80">
                  <span>Subtotal</span>
                  <span className="font-semibold">$299.99</span>
                </div>
                <div className="flex justify-between text-amber-200/80">
                  <span>Shipping</span>
                  <span className="font-semibold">$15.00</span>
                </div>
                <div className="flex justify-between text-amber-200/80">
                  <span>Tax (8%)</span>
                  <span className="font-semibold">$24.00</span>
                </div>
                
                <div className="h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent my-4" />
                
                <div className="flex justify-between items-center text-xl font-bold">
                  <span className="text-amber-300">Total</span>
                  <span className="text-3xl text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">
                    $338.99
                  </span>
                </div>
              </div>

              {/* Place Order Button */}
              <a 
                href="/order-confirmation"
                className="group relative w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-8 py-5 rounded-2xl shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105 font-bold text-lg overflow-hidden mb-6"
              >
                {/* Button Shine */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                
                <svg className="w-6 h-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="relative z-10">Place Order</span>
                
                {/* Button Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-400/50 to-amber-400/0 blur-xl group-hover:blur-2xl transition-all -z-10" />
              </a>

              {/* Trust Badges */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-amber-200/60 text-xs">
                  <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Secure 256-bit SSL encryption
                </div>
                <div className="flex items-center gap-2 text-amber-200/60 text-xs">
                  <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  30-day money-back guarantee
                </div>
                <div className="flex items-center gap-2 text-amber-200/60 text-xs">
                  <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  PCI DSS Level 1 certified
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}