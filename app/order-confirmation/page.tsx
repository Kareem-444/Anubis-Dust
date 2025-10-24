
"use client";
import { useEffect, useRef, useState } from 'react';

type ConfettiPiece = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
};

type Particle = {
  x: number;
  y: number;
  radius: number;
  speedX: number;
  speedY: number;
  opacity: number;
};

export default function OrderConfirmationPage() {
  const [confettiPieces, setConfettiPieces] = useState<ConfettiPiece[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Generate confetti
    const pieces: ConfettiPiece[] = [];
    for (let i = 0; i < 50; i++) {
      pieces.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 3 + Math.random() * 2,
        color: ['#f59e0b', '#dc2626', '#fbbf24', '#f97316'][Math.floor(Math.random() * 4)]
      });
    }
    setConfettiPieces(pieces);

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

    const particles: Particle[] = [];
    const particleCount = 40;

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

      particles.forEach((particle) => {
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

  const orderDetails = {
    orderNumber: '#1024',
    orderDate: new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }),
    items: [{
      name: 'Valley of the Kings Tomb Dust',
      price: 299.99,
      quantity: 1,
      image: '/globe.svg'
    }],
    total: 338.99,
    estimatedDelivery: '7-10 business days'
  };

  return (
    <main className="min-h-screen bg-black flex flex-col items-center py-16 px-4 relative overflow-hidden">
      {/* Animated Particle Background */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-30" />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950/70 via-black to-rose-950/50 pointer-events-none" />
      
      {/* Animated Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-600/15 rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '5s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-600/10 rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '6s', animationDelay: '2s' }} />

      {/* Confetti Animation */}
      {confettiPieces.map(piece => (
        <div
          key={piece.id}
          className="absolute top-0 w-2 h-2 opacity-70"
          style={{
            left: `${piece.left}%`,
            backgroundColor: piece.color,
            animation: `confettiFall ${piece.duration}s ease-in ${piece.delay}s`,
            animationFillMode: 'forwards'
          }}
        />
      ))}

      {/* Success Icon with Animation */}
      <div className="relative z-10 mb-8" style={{ animation: 'scaleIn 0.6s ease-out' }}>
        <div className="absolute inset-0 bg-green-500/30 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '2s' }} />
        <div 
          className="relative w-32 h-32 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-2xl"
          style={{
            boxShadow: '0 0 60px rgba(34, 197, 94, 0.6)',
            transform: `perspective(1000px) rotateX(${mousePosition.y * 0.1}deg) rotateY(${mousePosition.x * 0.1}deg)`,
          }}
        >
          <svg className="w-20 h-20 text-white animate-checkmark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      {/* Page Title */}
      <div className="relative mb-12 z-10 text-center">
        <h2 
          className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 mb-3"
          style={{
            textShadow: '0 0 40px rgba(34, 197, 94, 0.4)',
            animation: 'fadeInUp 0.8s ease-out 0.2s both'
          }}
        >
          Order Confirmed!
        </h2>
        <p className="text-amber-200/80 text-lg"
           style={{ animation: 'fadeInUp 0.8s ease-out 0.3s both' }}>
          Your mystical journey begins now
        </p>
      </div>

      {/* Main Confirmation Card */}
      <div 
        className="relative z-10 max-w-4xl w-full"
        style={{ animation: 'fadeInUp 0.8s ease-out 0.4s both' }}
      >
        <div className="bg-gradient-to-br from-amber-950/40 via-black/60 to-rose-950/40 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-amber-500/20 relative overflow-hidden">
          {/* Shimmer Effect */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-400/10 to-transparent animate-shimmer" 
                 style={{ backgroundSize: '200% 100%' }} />
          </div>

          <div className="relative z-10">
            {/* Success Message */}
            <div className="text-center mb-8 pb-8 border-b border-amber-500/20">
              <div className="text-2xl md:text-3xl text-amber-200 mb-4 font-semibold">
                Thank you for your purchase!
              </div>
              <p className="text-amber-200/70 mb-2">
                Your order of <span className="text-amber-300 font-semibold">Valley of the Kings Tomb Dust</span> has been received
              </p>
              <p className="text-green-400 font-bold text-lg">
                Order {orderDetails.orderNumber} is being processed
              </p>
            </div>

            {/* Order Details Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Order Information */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-amber-300 font-bold text-lg mb-4 flex items-center gap-2">
                    <span className="text-2xl">📋</span>
                    Order Details
                  </h3>
                  <div className="bg-amber-900/20 rounded-xl p-4 border border-amber-500/20 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-amber-200/60">Order Number:</span>
                      <span className="text-amber-200 font-semibold">{orderDetails.orderNumber}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-amber-200/60">Order Date:</span>
                      <span className="text-amber-200 font-semibold">{orderDetails.orderDate}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-amber-200/60">Total Amount:</span>
                      <span className="text-amber-200 font-semibold">${orderDetails.total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-amber-200/60">Status:</span>
                      <span className="text-green-400 font-semibold flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        Processing
                      </span>
                    </div>
                  </div>
                </div>

                {/* Shipping Information */}
                <div>
                  <h3 className="text-amber-300 font-bold text-lg mb-4 flex items-center gap-2">
                    <span className="text-2xl">🚚</span>
                    Shipping Info
                  </h3>
                  <div className="bg-amber-900/20 rounded-xl p-4 border border-amber-500/20">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full flex items-center justify-center text-2xl">
                        📦
                      </div>
                      <div>
                        <div className="text-amber-200 font-semibold">Standard Shipping</div>
                        <div className="text-amber-200/60 text-sm">Estimated delivery: {orderDetails.estimatedDelivery}</div>
                      </div>
                    </div>
                    <div className="text-xs text-amber-200/50 mt-3 pt-3 border-t border-amber-500/20">
                      You will receive a tracking number via email once your order ships
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Preview */}
              <div>
                <h3 className="text-amber-300 font-bold text-lg mb-4 flex items-center gap-2">
                  <span className="text-2xl">🏺</span>
                  Order Items
                </h3>
                {orderDetails.items.map((item, idx) => (
                  <div 
                    key={idx}
                    className="bg-gradient-to-r from-amber-900/20 to-rose-900/20 rounded-xl p-6 border border-amber-500/20"
                  >
                    <div className="flex items-center gap-6 mb-4">
                      <div className="relative flex-shrink-0">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/30 to-rose-500/30 rounded-full blur-xl" />
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-24 h-24 rounded-full border-4 border-amber-300/40 shadow-xl relative"
                          style={{ filter: 'drop-shadow(0 10px 20px rgba(251, 191, 36, 0.3))' }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-amber-200 font-bold mb-2">{item.name}</div>
                        <div className="flex items-center justify-between">
                          <span className="text-amber-200/60 text-sm">Qty: {item.quantity}</span>
                          <span className="text-amber-300 font-bold text-xl">${item.price.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Item Features */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1 text-green-400">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Authenticated
                      </div>
                      <div className="flex items-center gap-1 text-green-400">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Insured
                      </div>
                      <div className="flex items-center gap-1 text-green-400">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Certificate Included
                      </div>
                      <div className="flex items-center gap-1 text-green-400">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Premium Package
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-gradient-to-r from-blue-900/20 to-indigo-900/20 border border-blue-500/30 rounded-xl p-6 mb-8">
              <h3 className="text-blue-300 font-bold text-lg mb-4 flex items-center gap-2">
                <span className="text-2xl">📬</span>
                What happens next?
              </h3>
              <div className="space-y-3 text-sm text-blue-200/80">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold">1</span>
                  </div>
                  <div>You&#39;ll receive an <span className="font-semibold text-blue-200">order confirmation email</span> shortly</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold">2</span>
                  </div>
                  <div>We&#39;ll send you a <span className="font-semibold text-blue-200">tracking number</span> when your order ships</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold">3</span>
                  </div>
                  <div>Your artifact will arrive in <span className="font-semibold text-blue-200">{orderDetails.estimatedDelivery}</span></div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/products"
                className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-8 py-4 rounded-2xl shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105 font-bold text-lg overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <svg className="w-6 h-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="relative z-10">Continue Shopping</span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-400/50 to-amber-400/0 blur-xl group-hover:blur-2xl transition-all -z-10" />
              </a>

              <a 
                href="#"
                className="inline-flex items-center justify-center gap-3 bg-amber-900/30 border border-amber-500/30 text-amber-200 px-8 py-4 rounded-2xl hover:bg-amber-800/50 hover:border-amber-400/50 transition-all duration-300 transform hover:scale-105 font-semibold text-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                View Receipt
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="relative z-10 max-w-4xl w-full mt-8 text-center text-amber-200/60 text-sm"
           style={{ animation: 'fadeInUp 0.8s ease-out 0.6s both' }}>
        <p>Need help? Contact us at <a href="mailto:support@anubisdust.com" className="text-amber-300 hover:text-amber-200 underline">support@anubisdust.com</a></p>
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
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes checkmark {
          0% {
            stroke-dasharray: 0 100;
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dasharray: 100 100;
            stroke-dashoffset: 0;
          }
        }
        
        @keyframes confettiFall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
        
        .animate-checkmark {
          animation: checkmark 0.6s ease-out 0.3s both;
          stroke-dasharray: 100;
        }
      `}</style>
    </main>
  );
}