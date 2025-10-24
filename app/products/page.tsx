
'use client';
import { useEffect, useRef, useState } from 'react';

const product = {
  id: 1,
  name: 'Valley of the Kings Tomb Dust',
  description:
    'Genuine dust collected from the sacred tombs of the Valley of the Kings. Own a mystical relic of ancient Egypt, beautifully packaged and authenticated.',
  price: 299.99,
  image: '/globe.svg',
};

export default function ProductsPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const canvasRef = useRef(null);
  const productRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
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
    const particleCount = 60;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2.5 + 0.5,
        speedX: Math.random() * 0.6 - 0.3,
        speedY: Math.random() * 0.6 - 0.3,
        opacity: Math.random() * 0.6 + 0.2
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

  const features = [
    { icon: '🏺', title: 'Authenticated', desc: 'Certificate of authenticity' },
    { icon: '📜', title: 'Historic', desc: 'Valley of the Kings origin' },
    { icon: '🎁', title: 'Premium Pack', desc: 'Luxury presentation box' },
    { icon: '🔒', title: 'Sealed', desc: 'Tamper-proof container' }
  ];

  return (
    <main className="min-h-screen bg-black flex flex-col items-center py-16 px-4 relative overflow-hidden">
      {/* Animated Particle Background */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-30" />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950/60 via-black to-rose-950/40 pointer-events-none" />
      
      {/* Animated Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-600/15 rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '5s' }} />
      <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-rose-600/15 rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '7s', animationDelay: '2s' }} />

      {/* Decorative Floating Elements */}
      <div className="absolute top-32 left-20 text-amber-600/10 text-9xl animate-bounce" 
           style={{ animationDuration: '4s' }}>⬥</div>
      <div className="absolute top-1/2 right-16 text-amber-600/10 text-7xl animate-bounce" 
           style={{ animationDuration: '5s', animationDelay: '1.5s' }}>◈</div>

      {/* Page Title */}
      <div className="relative mb-12 z-10">
        <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 mb-2"
            style={{
              textShadow: '0 0 40px rgba(251, 191, 36, 0.4)',
              animation: 'fadeInUp 0.8s ease-out'
            }}>
          Our Featured Product
        </h2>
        <div className="h-1 w-32 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto rounded-full" />
      </div>

      {/* Product Card with 3D Effect */}
      <div 
        ref={productRef}
        className="relative z-10 max-w-5xl w-full"
        style={{
          animation: 'fadeInUp 1s ease-out 0.3s both'
        }}
      >
        <div 
          className="bg-gradient-to-br from-amber-950/40 via-black/60 to-rose-950/40 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-amber-500/20 relative overflow-hidden"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          style={{
            transform: isHovering 
              ? `perspective(1000px) rotateX(${mousePosition.y * 0.05}deg) rotateY(${mousePosition.x * 0.05}deg) scale(1.02)`
              : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
            transition: 'transform 0.2s ease-out'
          }}
        >
          {/* Card Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-rose-500/5 rounded-3xl" />
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-600/20 to-rose-600/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Animated Border */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent animate-shimmer" 
                 style={{ 
                   animationDuration: '3s',
                   backgroundSize: '200% 100%'
                 }} />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            {/* Product Image Section */}
            <div className="flex flex-col items-center">
              {/* 3D Image Container */}
              <div className="relative group mb-6">
                {/* Rotating Rings */}
                <div className="absolute inset-0 rounded-full border-2 border-amber-400/20 animate-spin" 
                     style={{ animationDuration: '20s', width: '280px', height: '280px', margin: 'auto' }} />
                <div className="absolute inset-0 rounded-full border-2 border-rose-400/15 animate-spin" 
                     style={{ animationDuration: '15s', animationDirection: 'reverse', width: '260px', height: '260px', margin: 'auto', top: '10px', left: '10px' }} />
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/30 to-rose-500/30 rounded-full blur-3xl group-hover:blur-4xl transition-all duration-500" 
                     style={{ width: '250px', height: '250px', margin: 'auto' }} />
                
                {/* Product Image */}
                <div 
                  className="relative z-10 transform group-hover:scale-110 transition-all duration-500"
                  style={{
                    transform: `perspective(1000px) rotateX(${mousePosition.y * 0.2}deg) rotateY(${mousePosition.x * 0.2}deg)`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-400/30 via-transparent to-rose-400/20 rounded-full blur-xl" />
                  <img 
                    src={product.image}
                    alt={product.name}
                    width="240"
                    height="240"
                    className="mx-auto rounded-full border-4 border-amber-300/40 shadow-2xl backdrop-blur-sm relative"
                    style={{
                      filter: 'drop-shadow(0 25px 50px rgba(251, 191, 36, 0.5))',
                    }}
                  />
                  
                  {/* Orbiting Particles */}
                  <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-amber-400 rounded-full -translate-x-1/2 -translate-y-1/2 animate-ping" />
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                {features.map((feature, idx) => (
                  <div 
                    key={idx}
                    className="bg-gradient-to-br from-amber-900/30 to-black/40 backdrop-blur-sm rounded-xl p-4 border border-amber-500/20 hover:border-amber-400/40 transition-all duration-300 hover:scale-105"
                    style={{
                      animation: `fadeInUp 0.6s ease-out ${0.5 + idx * 0.1}s both`
                    }}
                  >
                    <div className="text-3xl mb-2">{feature.icon}</div>
                    <div className="text-amber-300 font-semibold text-sm mb-1">{feature.title}</div>
                    <div className="text-amber-200/60 text-xs">{feature.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details Section */}
            <div className="flex flex-col space-y-6">
              {/* Product Name */}
              <h3 
                className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500"
                style={{
                  textShadow: '0 0 30px rgba(251, 191, 36, 0.3)',
                  animation: 'fadeInUp 0.8s ease-out 0.4s both'
                }}
              >
                {product.name}
              </h3>

              {/* Description */}
              <p 
                className="text-amber-100/80 text-lg leading-relaxed"
                style={{ animation: 'fadeInUp 0.8s ease-out 0.5s both' }}
              >
                {product.description}
              </p>

              {/* Specifications */}
              <div 
                className="bg-gradient-to-r from-amber-900/20 to-rose-900/20 rounded-xl p-4 border border-amber-500/20"
                style={{ animation: 'fadeInUp 0.8s ease-out 0.6s both' }}
              >
                <div className="text-amber-300 text-sm font-semibold mb-2">PRODUCT DETAILS</div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="text-amber-200/60">Weight:</div>
                  <div className="text-amber-200">50 grams</div>
                  <div className="text-amber-200/60">Container:</div>
                  <div className="text-amber-200">Glass vial</div>
                  <div className="text-amber-200/60">Origin:</div>
                  <div className="text-amber-200">Valley of Kings</div>
                  <div className="text-amber-200/60">Era:</div>
                  <div className="text-amber-200">New Kingdom</div>
                </div>
              </div>

              {/* Price and Quantity */}
              <div 
                className="flex items-center justify-between py-4"
                style={{ animation: 'fadeInUp 0.8s ease-out 0.7s both' }}
              >
                <div>
                  <div className="text-amber-300/70 text-sm mb-1">PRICE</div>
                  <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400"
                       style={{ textShadow: '0 0 20px rgba(251, 191, 36, 0.4)' }}>
                    ${product.price.toFixed(2)}
                  </div>
                </div>
                
                {/* Quantity Selector */}
                <div className="flex flex-col items-end">
                  <div className="text-amber-300/70 text-sm mb-2">QUANTITY</div>
                  <div className="flex items-center gap-3 bg-amber-900/30 rounded-lg p-2 border border-amber-500/30">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-lg bg-amber-800/50 hover:bg-amber-700 text-amber-200 font-bold transition-colors"
                    >
                      −
                    </button>
                    <span className="text-amber-200 font-bold w-8 text-center">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-amber-800/50 hover:bg-amber-700 text-amber-200 font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Add to Cart Button */}
              <a 
                href={`/cart?add=${product.id}`}
                className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-8 py-5 rounded-2xl shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 font-bold text-lg overflow-hidden"
                style={{ animation: 'fadeInUp 0.8s ease-out 0.8s both' }}
              >
                {/* Button Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                
                <svg className="w-6 h-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="relative z-10">Add to Cart</span>
                
                {/* Button Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-400/50 to-amber-400/0 blur-xl group-hover:blur-2xl transition-all -z-10" />
              </a>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-4 text-xs text-amber-300/60 justify-center"
                   style={{ animation: 'fadeInUp 0.8s ease-out 0.9s both' }}>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  Secure Checkout
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                    <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                  </svg>
                  Free Shipping
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Money-Back Guarantee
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
        
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
      `}</style>
    </main>
  );
}