'use client';
import { useEffect, useRef, useState } from 'react';

export default function PrivacyPolicyPage() {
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
           style={{ animationDuration: '4s' }}>🔒</div>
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
          Privacy Policy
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
                At <span className="font-bold text-amber-300">Anubis Dust</span>, your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you use our website and services.
              </p>
            </div>

            {/* Information We Collect Section */}
            <div 
              className="group"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.4s both' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-amber-300">Information We Collect</h2>
              </div>
              <div className="bg-amber-900/10 rounded-xl p-6 border border-amber-500/20 group-hover:border-amber-400/30 transition-colors">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>Personal information you provide (name, email, address, etc.)</span>
                  </li>
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>Order and payment details</span>
                  </li>
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>Usage data and cookies</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* How We Use Your Information Section */}
            <div 
              className="group"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.5s both' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-amber-300">How We Use Your Information</h2>
              </div>
              <div className="bg-amber-900/10 rounded-xl p-6 border border-amber-500/20 group-hover:border-amber-400/30 transition-colors">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>To process orders and provide services</span>
                  </li>
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>To communicate with you about your orders and inquiries</span>
                  </li>
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>To improve our website and offerings</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Data Protection Section */}
            <div 
              className="group"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.6s both' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-amber-300">Data Protection</h2>
              </div>
              <div className="bg-amber-900/10 rounded-xl p-6 border border-amber-500/20 group-hover:border-amber-400/30 transition-colors">
                <p className="text-amber-200 leading-relaxed">
                  We implement security measures to protect your data. We do not sell or share your personal information with third parties except as required by law or to fulfill your order.
                </p>
              </div>
            </div>

            {/* Your Rights Section */}
            <div 
              className="group"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.7s both' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-amber-300">Your Rights</h2>
              </div>
              <div className="bg-amber-900/10 rounded-xl p-6 border border-amber-500/20 group-hover:border-amber-400/30 transition-colors">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>Access, update, or delete your personal information</span>
                  </li>
                  <li className="flex items-start gap-3 text-amber-200">
                    <span className="text-amber-400 mt-1">✦</span>
                    <span>Opt out of marketing communications</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Section */}
            <div 
              className="bg-gradient-to-r from-amber-900/30 to-rose-900/30 rounded-2xl p-6 border border-amber-500/30 text-center"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.8s both' }}
            >
              <p className="text-amber-200 mb-4">
                For questions about this policy, contact us at:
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

            {/* Last Updated */}
            <div 
              className="text-center text-amber-200/60 text-sm pt-4"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.9s both' }}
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