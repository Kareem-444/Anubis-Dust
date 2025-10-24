'use client';
import { useEffect, useRef, useState } from 'react';

export default function ContactPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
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
           style={{ animationDuration: '4s' }}>✉️</div>
      <div className="absolute bottom-32 right-20 text-amber-600/10 text-7xl animate-float" 
           style={{ animationDuration: '5s', animationDelay: '2s' }}>📧</div>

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
          Contact Us
        </h2>
        <div className="h-1 w-40 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl w-full grid lg:grid-cols-3 gap-8">
        {/* Contact Form */}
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

            {/* Glow Effect */}
                  <p className="text-amber-200/60 text-sm">We&apos;ll get back to you within 24 hours</p>

            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-amber-300 mb-6">Send us a message</h3>
              
              {submitted ? (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4 animate-bounce">✓</div>
                  <p className="text-amber-300 text-xl mb-2">Message Sent Successfully!</p>
                  <p className="text-amber-200/60 text-sm">We&apos;ll get back to you within 24 hours</p>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-amber-300 font-semibold mb-2 text-sm">
                        Your Name *
                      </label>
                      <input 
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-black/30 border border-amber-500/30 rounded-xl text-amber-200 placeholder-amber-200/30 focus:border-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all"
                        placeholder="John Doe"
                        required 
                      />
                    </div>
                    <div>
                      <label className="block text-amber-300 font-semibold mb-2 text-sm">
                        Email Address *
                      </label>
                      <input 
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-black/30 border border-amber-500/30 rounded-xl text-amber-200 placeholder-amber-200/30 focus:border-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all"
                        placeholder="john@example.com"
                        required 
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-amber-300 font-semibold mb-2 text-sm">
                      Subject *
                    </label>
                    <input 
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-black/30 border border-amber-500/30 rounded-xl text-amber-200 placeholder-amber-200/30 focus:border-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all"
                      placeholder="Product inquiry, shipping question, etc."
                      required 
                    />
                  </div>

                  <div>
                    <label className="block text-amber-300 font-semibold mb-2 text-sm">
                      Message *
                    </label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 bg-black/30 border border-amber-500/30 rounded-xl text-amber-200 placeholder-amber-200/30 focus:border-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all"
                      placeholder="Type your message here..."
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full mt-6 bg-gradient-to-r from-amber-600 to-amber-700 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
        {/* Contact Info Card */}
        <div className="bg-gradient-to-br from-amber-950/40 via-black/60 to-rose-950/40 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 border border-amber-500/20 flex flex-col justify-center items-center" style={{ animation: 'fadeInUp 0.8s ease-out 0.3s both' }}>
          <h3 className="text-2xl font-bold text-amber-300 mb-4">Contact Information</h3>
          <div className="text-amber-200/80 mb-2">Email: <a href="mailto:support@anubisdust.com" className="text-amber-300 hover:text-amber-200 underline">support@anubisdust.com</a></div>
          <div className="text-amber-200/80 mb-2">Phone: <span className="text-amber-300">+1 (555) 123-4567</span></div>
          <div className="text-amber-200/80">Address: <span className="text-amber-300">Valley of the Kings, Egypt</span></div>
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