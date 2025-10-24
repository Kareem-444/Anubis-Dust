
'use client';
import { useEffect, useRef, useState } from 'react';

export default function CartPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cart, setCart] = useState([{
    id: 1,
    name: 'Valley of the Kings Tomb Dust',
    price: 299.99,
    quantity: 1,
    image: '/globe.svg',
  }]);
  const canvasRef = useRef(null);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const subtotal = total;
  const shipping = total > 0 ? 15.00 : 0;
  const tax = total * 0.08;
  const grandTotal = subtotal + shipping + tax;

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
    const canvas = canvasRef.current as HTMLCanvasElement | null;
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

  const updateQuantity = (id: number, delta: number) => {
    setCart(cart.map(item => 
      item.id === id 
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    ));
  };

  const removeItem = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <main className="min-h-screen bg-black flex flex-col items-center py-16 px-4 relative overflow-hidden">
      {/* Animated Particle Background */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-30" />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950/70 via-black to-rose-950/50 pointer-events-none" />
      
      {/* Animated Glow Orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-600/15 rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '5s' }} />
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-rose-600/15 rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '6s', animationDelay: '1.5s' }} />

      {/* Decorative Elements */}
      <div className="absolute top-24 left-16 text-amber-600/10 text-8xl animate-float" 
           style={{ animationDuration: '4s' }}>🛒</div>
      <div className="absolute bottom-32 right-20 text-amber-600/10 text-7xl animate-float" 
           style={{ animationDuration: '5s', animationDelay: '2s' }}>✦</div>

      {/* Page Title */}
      <div className="relative mb-12 z-10">
        <h2 
          className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 mb-3"
          style={{
            textShadow: '0 0 40px rgba(251, 191, 36, 0.4)',
            animation: 'fadeInUp 0.8s ease-out',
            transform: `perspective(1000px) rotateX(${mousePosition.y * 0.05}deg) rotateY(${mousePosition.x * 0.05}deg)`
          }}
        >
          Your Sacred Cart
        </h2>
        <div className="h-1 w-40 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl w-full grid lg:grid-cols-3 gap-8">
        {/* Cart Items Section */}
        <div className="lg:col-span-2">
          <div 
            className="bg-gradient-to-br from-amber-950/40 via-black/60 to-rose-950/40 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 border border-amber-500/20"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}
          >
            {/* Shimmer Border Effect */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent animate-shimmer" 
                   style={{ backgroundSize: '200% 100%' }} />
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4 animate-bounce">🏺</div>
                <p className="text-amber-300 text-xl mb-2">Your cart is empty</p>
                <p className="text-amber-200/60 text-sm">Add some mystical artifacts to begin your journey</p>
                <a 
                  href="/products"
                  className="inline-block mt-6 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-6 py-3 rounded-xl hover:scale-105 transition-transform"
                >
                  Browse Products
                </a>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Cart Header */}
                <div className="flex items-center justify-between pb-4 border-b border-amber-500/20">
                  <h3 className="text-2xl font-bold text-amber-300">Cart Items</h3>
                  <div className="text-amber-200/60 text-sm">{cart.length} {cart.length === 1 ? 'item' : 'items'}</div>
                </div>

                {/* Cart Items */}
                {cart.map((item, idx) => (
                  <div 
                    key={item.id}
                    className="group relative bg-gradient-to-r from-amber-900/20 to-rose-900/20 rounded-2xl p-6 border border-amber-500/20 hover:border-amber-400/40 transition-all duration-300 hover:scale-[1.02]"
                    style={{ animation: `fadeInUp 0.6s ease-out ${0.3 + idx * 0.1}s both` }}
                  >
                    {/* Item Glow on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-600/0 to-rose-600/0 group-hover:from-amber-600/5 group-hover:to-rose-600/5 rounded-2xl transition-all duration-300" />
                    
                    <div className="flex items-center gap-6 relative z-10">
                      {/* Product Image with 3D Effect */}
                      <div className="relative flex-shrink-0">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/30 to-rose-500/30 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                        <div 
                          className="relative transform group-hover:scale-110 transition-transform duration-300"
                          style={{
                            transform: `perspective(500px) rotateY(${mousePosition.x * 0.1}deg)`
                          }}
                        >
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-24 h-24 rounded-full border-4 border-amber-300/40 shadow-xl"
                            style={{ filter: 'drop-shadow(0 10px 20px rgba(251, 191, 36, 0.3))' }}
                          />
                        </div>
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-lg font-bold text-amber-200 mb-2 truncate">{item.name}</h4>
                        <div className="flex items-center gap-4 mb-3">
                          <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">
                            ${item.price.toFixed(2)}
                          </span>
                          <span className="text-amber-200/50 text-sm">per item</span>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 bg-amber-900/30 rounded-lg p-1 border border-amber-500/30">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 rounded-lg bg-amber-800/50 hover:bg-amber-700 text-amber-200 font-bold transition-colors"
                            >
                              −
                            </button>
                            <span className="text-amber-200 font-bold w-10 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 rounded-lg bg-amber-800/50 hover:bg-amber-700 text-amber-200 font-bold transition-colors"
                            >
                              +
                            </button>
                          </div>

                          <div className="text-amber-300/70 text-sm">
                            Subtotal: <span className="font-bold text-amber-300">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="flex-shrink-0 w-10 h-10 rounded-full bg-rose-900/30 hover:bg-rose-800/50 border border-rose-500/30 hover:border-rose-400/50 text-rose-300 transition-all hover:scale-110"
                        title="Remove item"
                      >
                        <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}

                {/* Continue Shopping */}
                <a 
                  href="/products"
                  className="flex items-center justify-center gap-2 text-amber-300 hover:text-amber-200 transition-colors py-4 group"
                >
                  <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Continue Shopping
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary Section */}
        {cart.length > 0 && (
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

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-amber-200/80">
                    <span>Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-amber-200/80">
                    <span>Shipping</span>
                    <span className="font-semibold">${shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-amber-200/80">
                    <span>Tax (8%)</span>
                    <span className="font-semibold">${tax.toFixed(2)}</span>
                  </div>
                  
                  <div className="h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent my-4" />
                  
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span className="text-amber-300">Total</span>
                    <span className="text-3xl text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">
                      ${grandTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mb-6">
                  <div className="bg-amber-900/20 rounded-xl p-4 border border-amber-500/20">
                    <label className="text-amber-300 text-sm font-semibold mb-2 block">Promo Code</label>
                    <div className="flex gap-2">
                      <input 
                        type="text"
                        placeholder="Enter code"
                        className="flex-1 bg-black/30 border border-amber-500/30 rounded-lg px-4 py-2 text-amber-200 placeholder-amber-200/30 focus:border-amber-400/50 focus:outline-none transition-colors"
                      />
                      <button className="bg-amber-800/50 hover:bg-amber-700 text-amber-200 px-4 py-2 rounded-lg font-semibold transition-colors">
                        Apply
                      </button>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <a 
                  href="/checkout"
                  className="group relative w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-8 py-5 rounded-2xl shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105 font-bold text-lg overflow-hidden"
                >
                  {/* Button Shine */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  
                  <svg className="w-6 h-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="relative z-10">Proceed to Checkout</span>
                  
                  {/* Button Glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-400/50 to-amber-400/0 blur-xl group-hover:blur-2xl transition-all -z-10" />
                </a>

                {/* Trust Badges */}
                <div className="mt-6 space-y-3">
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
                    Free shipping on orders over $200
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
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