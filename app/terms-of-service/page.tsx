'use client';
import { useEffect, useRef, useState } from 'react';

export default function TermsOfServicePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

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
           style={{ animationDuration: '4s' }}>📜</div>
      <div className="absolute bottom-32 right-20 text-amber-600/10 text-7xl animate-float" 
           style={{ animationDuration: '5s', animationDelay: '2s' }}>✦</div>

      {/* Page Title */}
      <div className="relative mb-12 z-10 text-center">
        <h1 
          className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 mb-3"
          style={{
            textShadow: '0 0 40px rgba(251, 191, 36, 0.4)',
            animation: 'fadeInUp 0.8s ease-out',
            transform: `perspective(1000px) rotateX(${mousePosition.y * 0.05}deg) rotateY(${mousePosition.x * 0.05}deg)`
          }}
        >
          Terms of Service
        </h1>
        <div className="h-1 w-40 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto rounded-full" />
      </div>

      {/* Content Container */}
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

          <div className="relative z-10 space-y-8">
            {/* Introduction */}
            <div 
              className="bg-gradient-to-r from-amber-900/20 to-rose-900/20 rounded-2xl p-6 border border-amber-500/20"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.3s both' }}
            >
              <p className="text-amber-200 leading-relaxed">
                Welcome to <span className="font-bold text-amber-300">Anubis Dust</span>. By using our website and services, you agree to the following terms and conditions:
              </p>
            </div>

            {/* Use of Our Services Section */}
            <div 
              className="group"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.4s both' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-amber-300">Use of Our Services</h2>
              </div>
              <div className="bg-amber-900/10 rounded-xl p-6 border border-amber-500/20 group-hover:border-amber-400/30 transition-colors">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>You must be at least 18 years old to make a purchase</span>
                  </li>
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>Provide accurate information when placing orders</span>
                  </li>
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>Do not use our products for illegal purposes</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Orders and Payment Section */}
            <div 
              className="group"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.5s both' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-amber-300">Orders and Payment</h2>
              </div>
              <div className="bg-amber-900/10 rounded-xl p-6 border border-amber-500/20 group-hover:border-amber-400/30 transition-colors">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>All sales are final unless otherwise stated</span>
                  </li>
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>We reserve the right to refuse or cancel orders</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Intellectual Property Section */}
            <div 
              className="group"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.6s both' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-amber-300">Intellectual Property</h2>
              </div>
              <div className="bg-amber-900/10 rounded-xl p-6 border border-amber-500/20 group-hover:border-amber-400/30 transition-colors">
                <p className="text-amber-200 leading-relaxed">
                  All content on this site is the property of Anubis Dust and may not be used without permission.
                </p>
              </div>
            </div>

            {/* Limitation of Liability Section */}
            <div 
              className="group"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.7s both' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-amber-300">Limitation of Liability</h2>
              </div>
              <div className="bg-amber-900/10 rounded-xl p-6 border border-amber-500/20 group-hover:border-amber-400/30 transition-colors">
                <p className="text-amber-200 leading-relaxed">
                  Anubis Dust is not liable for any damages arising from the use of our products or website.
                </p>
              </div>
            </div>

            {/* Contact Section */}
            <div 
              className="bg-gradient-to-r from-amber-900/30 to-rose-900/30 rounded-2xl p-6 border border-amber-500/30 text-center"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.8s both' }}
            >
              <p className="text-amber-200 mb-4">
                For questions about these terms, contact us at:
              </p>
              <a 
                href="mailto:support@anubisdust.com" 
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-6 py-3 rounded-xl hover:scale-105 transition-transform shadow-lg hover:shadow-amber-500/50 font-semibold"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                support@anubisdust.com
              </a>
            </div>

            {/* Important Notice */}
            <div 
              className="bg-rose-900/20 border border-rose-500/30 rounded-xl p-5 flex items-start gap-3"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.9s both' }}
            >
              <svg className="w-6 h-6 text-rose-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-sm text-amber-200/80">
                <span className="font-bold text-rose-300">Important:</span> By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
              </div>
            </div>

            {/* Last Updated */}
            <div 
              className="text-center text-amber-200/60 text-sm pt-4"
              style={{ animation: 'fadeInUp 0.6s ease-out 1s both' }}
            >
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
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