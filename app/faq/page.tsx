'use client';
import { useEffect, useRef, useState } from 'react';

export default function FAQPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const faqs = [
    {
      question: "Is the tomb dust authentic?",
      answer: "Yes, every package is sourced and authenticated from the Valley of the Kings. Each piece comes with a certificate of authenticity and detailed provenance documentation."
    },
    {
      question: "How is the dust packaged?",
      answer: "Each order comes in a sealed glass vial with a certificate of authenticity. The vial is elegantly presented in a custom wooden box with Egyptian-inspired engravings, ensuring both preservation and presentation."
    },
    {
      question: "Can I order from outside Egypt?",
      answer: "Yes, we ship worldwide with secure packaging. We use specialized shipping methods with full insurance and tracking to ensure your precious artifact arrives safely, no matter where you are."
    },
    {
      question: "Is it safe to own?",
      answer: "Absolutely. The dust is handled and packaged with care and respect for all safety standards. Each specimen is carefully cleaned, sealed, and certified safe for collection and display."
    },
    {
      question: "What makes Anubis Dust different from other collectors?",
      answer: "We combine archaeological expertise with ethical sourcing practices. Our team works directly with certified Egyptian antiquities specialists to ensure every piece meets the highest standards of authenticity and legal compliance."
    },
    {
      question: "Do you offer bulk or wholesale pricing?",
      answer: "Yes, we offer special pricing for museums, educational institutions, and serious collectors. Please contact our sales team for customized packages and volume discounts."
    }
  ];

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

    // Type assertion for canvas and ctx
    (canvas as HTMLCanvasElement).width = window.innerWidth;
    (canvas as HTMLCanvasElement).height = window.innerHeight;

    type Particle = {
      x: number;
      y: number;
      radius: number;
      speedX: number;
      speedY: number;
      opacity: number;
    };

    const particleCount = 50;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        speedX: Math.random() * 0.5 - 0.25,
        speedY: Math.random() * 0.5 - 0.25,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;

        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#FFD580";
        ctx.shadowColor = "#FFD580";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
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
           style={{ animationDuration: '4s' }}>❓</div>
      <div className="absolute bottom-32 right-20 text-amber-600/10 text-7xl animate-float" 
           style={{ animationDuration: '5s', animationDelay: '2s' }}>📜</div>

      {/* Page Title */}
      <div className="relative mb-12 z-10">
        <h2 
          className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 mb-3 text-center"
          style={{
            textShadow: '0 0 40px rgba(251, 191, 36, 0.4)',
            animation: 'fadeInUp 0.8s ease-out',
            transform: `perspective(1000px) rotateX(${mousePosition.y * 0.05}deg) rotateY(${mousePosition.x * 0.05}deg)`
          }}
        >
          Frequently Asked Questions
        </h2>
        <div className="h-1 w-40 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto rounded-full" />
      </div>

      {/* FAQ Content */}
      <div className="relative z-10 max-w-4xl w-full">
        <div 
          className="bg-gradient-to-br from-amber-950/40 via-black/60 to-rose-950/40 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-10 border border-amber-500/20"
          style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}
        >
          {/* Shimmer Border Effect */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent animate-shimmer" 
                 style={{ backgroundSize: '200% 100%' }} />
          </div>

          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-600/10 to-rose-600/10 rounded-3xl blur-xl" />

          <div className="relative z-10 space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-r from-amber-900/20 to-rose-900/20 rounded-2xl border border-amber-500/20 hover:border-amber-400/40 transition-all overflow-hidden"
                style={{ animation: `fadeInUp 0.6s ease-out ${0.3 + index * 0.1}s both` }}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center text-white font-bold shadow-lg">
                      {index + 1}
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-amber-200 flex-1 pt-1">
                      {faq.question}
                    </h3>
                  </div>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-amber-800/50 flex items-center justify-center text-amber-300 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-6 pb-6 pl-20">
                    <div className="h-px bg-gradient-to-r from-amber-500/30 to-transparent mb-4" />
                    <p className="text-amber-100/80 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className="mt-10 p-6 bg-gradient-to-r from-amber-900/30 to-rose-900/30 rounded-2xl border border-amber-500/30">
            <div className="text-center">
              <h3 className="text-xl font-bold text-amber-300 mb-2">Still have questions?</h3>
              <p className="text-amber-200/70 mb-4">Our team of experts is here to help you with any inquiries.</p>
              <a 
                href="/contact"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-6 py-3 rounded-xl hover:scale-105 transition-transform font-semibold shadow-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact Us
              </a>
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