"use client";
import { useEffect, useRef, useState } from 'react';

export default function AboutPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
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
           style={{ animationDuration: '4s' }}>🏺</div>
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
          About Anubis Dust
        </h2>
        <div className="h-1 w-40 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto rounded-full" />
      </div>

      {/* Content Card */}
      <div className="relative z-10 max-w-4xl w-full">
        <div 
          className="bg-gradient-to-br from-amber-950/40 via-black/60 to-rose-950/40 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-amber-500/20"
          style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}
        >
          {/* Shimmer Border Effect */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent animate-shimmer" 
                 style={{ backgroundSize: '200% 100%' }} />
          </div>

          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-600/10 to-rose-600/10 rounded-3xl blur-xl" />

          <div className="relative z-10 space-y-6 text-amber-100">
            <p className="text-lg leading-relaxed">
              Anubis Dust is dedicated to bringing the mystique and wonder of Ancient Egypt to your home. Our Valley of the Kings Tomb Dust is sourced with respect for history and culture, packaged with care, and authenticated for your peace of mind.
            </p>
            
            <div className="h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent my-6" />
            
            <p className="text-lg leading-relaxed">
              We believe in the magic of the past and the stories that connect us to ancient civilizations. Every grain of dust is a piece of legend, a symbol of eternity, and a unique collectible for enthusiasts and dreamers alike.
            </p>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-amber-900/30 to-rose-900/30 rounded-2xl border border-amber-500/30">
              <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400 text-center">
                Own a piece of history. Embrace the legend.
              </p>
            </div>

            {/* Feature Icons */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="text-center p-6 bg-amber-900/20 rounded-2xl border border-amber-500/20 hover:border-amber-400/40 transition-all hover:scale-105">
                <div className="text-4xl mb-3">🏛️</div>
                <h3 className="text-amber-300 font-bold mb-2">Authentic</h3>
                <p className="text-amber-200/60 text-sm">Genuine artifacts with verified origins</p>
              </div>
              
              <div className="text-center p-6 bg-amber-900/20 rounded-2xl border border-amber-500/20 hover:border-amber-400/40 transition-all hover:scale-105">
                <div className="text-4xl mb-3">✨</div>
                <h3 className="text-amber-300 font-bold mb-2">Mystical</h3>
                <p className="text-amber-200/60 text-sm">Connect with ancient legends</p>
              </div>
              
              <div className="text-center p-6 bg-amber-900/20 rounded-2xl border border-amber-500/20 hover:border-amber-400/40 transition-all hover:scale-105">
                <div className="text-4xl mb-3">🔒</div>
                <h3 className="text-amber-300 font-bold mb-2">Certified</h3>
                <p className="text-amber-200/60 text-sm">Each piece comes with authentication</p>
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
