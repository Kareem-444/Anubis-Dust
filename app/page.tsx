
'use client';

import { useEffect, useRef, useState } from 'react';


export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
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
        radius: Math.random() * 2 + 1,
        speedX: Math.random() * 0.5 - 0.25,
        speedY: Math.random() * 0.5 - 0.25,
        opacity: Math.random() * 0.5 + 0.2
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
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
    <div className="font-sans min-h-screen flex flex-col relative overflow-hidden bg-black">
      {/* Animated Particle Background */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-30" />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950/80 via-black to-rose-950/60 pointer-events-none" />
      
      {/* Animated Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '4s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-rose-600/20 rounded-full blur-3xl animate-pulse" 
           style={{ animationDuration: '6s', animationDelay: '1s' }} />

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center flex-1 text-center py-16 px-4 relative z-10">
        {/* Floating Decorative Elements */}
        <div className="absolute top-20 left-10 text-amber-600/20 text-8xl animate-bounce" 
             style={{ animationDuration: '3s', animationDelay: '0s' }}>✦</div>
        <div className="absolute top-40 right-20 text-amber-600/20 text-6xl animate-bounce" 
             style={{ animationDuration: '4s', animationDelay: '1s' }}>◆</div>
        <div className="absolute bottom-32 left-1/4 text-rose-600/20 text-7xl animate-bounce" 
             style={{ animationDuration: '5s', animationDelay: '2s' }}>✧</div>

        {/* Animated Title with 3D Effect */}
        <div className="relative mb-6 group">
          <h1 
            className="text-7xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 drop-shadow-2xl tracking-tight transform transition-all duration-300 hover:scale-105"
            style={{
              transform: `perspective(1000px) rotateX(${mousePosition.y * 0.1}deg) rotateY(${mousePosition.x * 0.1}deg)`,
              textShadow: '0 0 40px rgba(251, 191, 36, 0.5), 0 0 80px rgba(251, 191, 36, 0.3)',
            }}
          >
            ANUBIS DUST
          </h1>
          <div className="absolute -inset-4 bg-gradient-to-r from-amber-600/20 to-rose-600/20 blur-2xl -z-10 group-hover:blur-3xl transition-all duration-300" />
        </div>

        {/* Subtitle with Animation */}
        <p className="text-xl md:text-2xl text-amber-200 mb-12 max-w-3xl leading-relaxed font-light tracking-wide animate-fade-in px-4"
           style={{
             animation: 'fadeInUp 1s ease-out 0.3s both',
             textShadow: '0 2px 20px rgba(0, 0, 0, 0.8)'
           }}>
          Authentic Valley of the Kings Tomb Dust
          <br />
          <span className="text-amber-400 font-semibold">Own a piece of ancient mystery</span>
        </p>

        {/* 3D Image Container with Advanced Effects */}
        <div 
          className="relative mb-12 group cursor-pointer"
          style={{
            transform: `perspective(1000px) rotateX(${scrollY * 0.02}deg) rotateY(${mousePosition.x * 0.3}deg)`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/40 to-rose-500/40 rounded-full blur-3xl group-hover:blur-4xl transition-all duration-500 animate-pulse" 
               style={{ animationDuration: '3s' }} />
          
          {/* Rotating Ring */}
          <div className="absolute inset-0 rounded-full border-4 border-amber-400/30 animate-spin group-hover:border-amber-300/50 transition-colors" 
               style={{ animationDuration: '20s' }} />
          <div className="absolute inset-4 rounded-full border-2 border-rose-400/20 animate-spin group-hover:border-rose-300/40 transition-colors" 
               style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
          
          {/* Image with 3D Transform */}
          <div className="relative z-10 transform group-hover:scale-110 transition-transform duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-transparent rounded-full" />
            <img 
              src="/globe.svg" 
              alt="Valley of the Kings" 
              width="200" 
              height="200" 
              className="mx-auto rounded-full shadow-2xl border-4 border-amber-300/50 backdrop-blur-sm relative z-10"
              style={{
                filter: 'drop-shadow(0 20px 40px rgba(251, 191, 36, 0.4))',
              }}
            />
          </div>
          
          {/* Orbiting Particles */}
          <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-amber-400 rounded-full -translate-x-1/2 -translate-y-1/2 animate-ping" 
               style={{ animationDuration: '2s' }} />
        </div>

        {/* Premium CTA Button */}
        <a 
          href="/products" 
          className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-10 py-5 rounded-2xl shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 font-bold text-lg overflow-hidden"
        >
          {/* Button Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          
          <span className="relative z-10">Shop Now</span>
          <svg className="w-6 h-6 transform group-hover:translate-x-2 transition-transform relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
          
          {/* Button Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-400/50 to-amber-400/0 blur-xl group-hover:blur-2xl transition-all -z-10" />
        </a>

        {/* Trust Indicators */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 text-amber-300/70 text-sm animate-fade-in"
             style={{ animation: 'fadeInUp 1s ease-out 0.6s both' }}>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>100% Authentic</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
              <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
            </svg>
            <span>Secure Shipping</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Certificate Included</span>
          </div>
        </div>
      </main>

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
      `}</style>
    </div>
  );
}