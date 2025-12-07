import React, { useState, useEffect } from 'react';

function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0E27] relative overflow-hidden font-['Poppins']">
      {/* Custom Styles for Animations and Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Oswald:wght@400;600;700&family=Poppins:wght@300;400;500;600;700&display=swap');
        
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(212, 255, 0, 0.7); }
          50% { transform: scale(1.05); box-shadow: 0 0 20px 10px rgba(212, 255, 0, 0); }
        }
        
        @keyframes glitch {
          0%, 90%, 100% { transform: translate(0); }
          92% { transform: translate(-2px, 2px); }
          94% { transform: translate(2px, -2px); }
          96% { transform: translate(-2px, -2px); }
          98% { transform: translate(2px, 2px); }
        }
        
        @keyframes floatBadge {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        .animate-grid { animation: gridMove 20s linear infinite; }
        .animate-float { animation: float 8s ease-in-out infinite; }
        .animate-slideDown { animation: slideDown 0.8s ease-out; }
        .animate-fadeInUp { animation: fadeInUp 1s ease-out both; }
        .animate-fadeInRight { animation: fadeInRight 1s ease-out 0.5s both; }
        .animate-pulse-custom { animation: pulse 2s ease-in-out infinite; }
        .animate-glitch { animation: glitch 3s infinite; }
        .animate-floatBadge { animation: floatBadge 4s ease-in-out infinite; }
        .animate-scroll { animation: scroll 30s linear infinite; }
      `}</style>

      {/* Animated Background Grid */}
      <div 
        className="absolute inset-0 animate-grid z-[1]"
        style={{
          backgroundImage: 'linear-gradient(90deg, rgba(212, 255, 0, 0.03) 1px, transparent 1px), linear-gradient(rgba(212, 255, 0, 0.03) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />

      {/* Glowing Orbs */}
      <div className="absolute w-[400px] h-[400px] rounded-full blur-[80px] opacity-15 bg-[#D4FF00] -top-[100px] -left-[100px] animate-float z-[1]" />
      <div className="absolute w-[300px] h-[300px] rounded-full blur-[80px] opacity-15 bg-[#39FF14] -bottom-[50px] right-[10%] animate-float z-[1]" style={{animationDelay: '2s'}} />
      <div className="absolute w-[250px] h-[250px] rounded-full blur-[80px] opacity-15 bg-[#D4FF00] top-[40%] -right-[100px] animate-float z-[1]" style={{animationDelay: '4s'}} />

      {/* Navigation */}
      <nav className="relative z-[100] flex justify-between items-center px-[5%] py-6 animate-slideDown">
        {/* Logo */}
        <div className="flex items-center gap-2 font-['Bebas_Neue'] text-4xl text-white tracking-[2px]">
          <div className="w-[45px] h-[45px] bg-[#D4FF00] rounded-full flex items-center justify-center relative animate-pulse-custom">
            <div className="absolute w-[18px] h-[3px] bg-[#0A0E27] rounded-sm rotate-45" />
            <div className="absolute w-[18px] h-[3px] bg-[#0A0E27] rounded-sm -rotate-45" />
          </div>
          FITWELL
        </div>

        {/* Nav Links */}
        <ul className="hidden lg:flex gap-10 list-none">
          {['Home', 'About Us', 'Services', 'Blog', 'Pages', 'Contact Us'].map((item) => (
            <li key={item}>
              <a 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-white text-[0.95rem] font-medium relative transition-colors duration-300 hover:text-[#D4FF00] after:content-[''] after:absolute after:bottom-[-5px] after:left-0 after:w-0 after:h-[2px] after:bg-[#D4FF00] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <button className="bg-[#D4FF00] text-[#0A0E27] border-none px-8 py-3.5 rounded-full font-semibold text-[0.95rem] cursor-pointer relative overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(212,255,0,0.4)] group">
          Get Started
          <span className="absolute right-6 group-hover:translate-x-1 transition-transform duration-300">→</span>
        </button>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-[5%] py-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-100px)]">
        {/* Left Column - Text Content */}
        <div className="animate-fadeInUp">
          {/* Title */}
          <h1 className="font-['Bebas_Neue'] text-[clamp(3rem,7vw,5.5rem)] leading-[1.1] text-white mb-6 tracking-[3px]">
            YOUR BODY CAN <span className="text-[#D4FF00] inline-block animate-glitch">STAND</span><br />
            <span className="text-[#D4FF00] inline-block animate-glitch">ALMOST</span> ANYTHING.
          </h1>

          {/* Description */}
          <p className="text-lg leading-relaxed text-white/80 mb-10 max-w-[540px] pl-4 border-l-[3px] border-[#D4FF00]" style={{animationDelay: '0.5s'}}>
            It's your mind that needs convincing. Push past your limits, stay 
            committed, and watch as your body transforms into a powerhouse of 
            strength and resilience. Start your journey today & truly capable of!
          </p>

          {/* Stats */}
          <div className="flex flex-col sm:flex-row gap-12 mb-12" style={{animationDelay: '0.7s'}}>
            <div className="flex-1">
              <div className="font-['Oswald'] text-5xl font-bold text-[#D4FF00] leading-none mb-2">1200+</div>
              <div className="text-sm text-white/70 font-normal">Active Members</div>
            </div>
            <div className="flex-1">
              <div className="font-['Oswald'] text-5xl font-bold text-[#D4FF00] leading-none mb-2">12+</div>
              <div className="text-sm text-white/70 font-normal">Certified Trainers</div>
            </div>
            <div className="flex-1">
              <div className="font-['Oswald'] text-5xl font-bold text-[#D4FF00] leading-none mb-2">20+</div>
              <div className="text-sm text-white/70 font-normal">Year Of Experience</div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-6" style={{animationDelay: '0.9s'}}>
            <button className="bg-[#D4FF00] text-[#0A0E27] border-none px-10 py-4 rounded-full font-semibold text-base cursor-pointer relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(212,255,0,0.5)] flex items-center justify-center gap-2 group before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-0 before:h-0 before:rounded-full before:bg-[rgba(10,14,39,0.2)] before:transition-all before:duration-600 hover:before:w-[300px] hover:before:h-[300px]">
              <span className="relative z-10">Get Started</span>
              <span className="relative z-10">→</span>
            </button>
            <button className="bg-transparent text-white border-2 border-white/30 px-10 py-4 rounded-full font-semibold text-base cursor-pointer transition-all duration-300 hover:border-[#D4FF00] hover:text-[#D4FF00] hover:-translate-y-1 flex items-center justify-center gap-2">
              <span>Explore More</span>
              <span>→</span>
            </button>
          </div>
        </div>

        {/* Right Column - Image */}
        <div className="relative h-[600px] animate-fadeInRight">
          <div className="relative h-full flex items-center justify-center">
            {/* Hero Image */}
            <div className="w-full max-w-[500px] h-full relative">
              <img 
                src="https://html.awaikenthemes.com/fitwell/images/hero-img.png"
                alt="Fitness athlete"
                className="w-full h-full object-contain relative z-10"
              />
              {/* Background Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[rgba(212,255,0,0.1)] to-[rgba(57,255,20,0.1)] rounded-[20px] blur-xl -z-10" />
            </div>

            {/* Floating Badge 1 */}
            <div className="absolute top-[10%] -right-[10%] w-[140px] h-[140px] bg-[rgba(10,14,39,0.9)] backdrop-blur-[10px] rounded-full border-2 border-[#D4FF00] flex flex-col items-center justify-center animate-floatBadge">
              <div className="font-['Oswald'] text-xs text-white/70 uppercase tracking-wider mb-1">Exercise</div>
              <div className="text-3xl mb-1">💪</div>
              <div className="font-['Bebas_Neue'] text-3xl text-[#D4FF00] leading-none">& Improve</div>
            </div>

            {/* Floating Badge 2 */}
            <div className="absolute bottom-[15%] -left-[5%] w-[140px] h-[140px] bg-[rgba(10,14,39,0.9)] backdrop-blur-[10px] rounded-full border-2 border-[#D4FF00] flex flex-col items-center justify-center animate-floatBadge" style={{animationDelay: '1.5s'}}>
              <div className="font-['Oswald'] text-xs text-white/70 uppercase tracking-wider mb-1">Body</div>
              <div className="text-3xl mb-1">🏋️</div>
              <div className="font-['Bebas_Neue'] text-3xl text-[#D4FF00] leading-none">Building</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scrolling Banner */}
      <div className="absolute bottom-0 left-0 w-full bg-[#D4FF00] py-4 overflow-hidden z-50">
        <div className="flex animate-scroll w-fit">
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              <div className="flex items-center gap-4 px-12 font-['Bebas_Neue'] text-2xl text-[#0A0E27] whitespace-nowrap tracking-[2px]">
                PERSONAL TRAINING
                <div className="w-2 h-2 bg-[#0A0E27] rotate-45" />
              </div>
              <div className="flex items-center gap-4 px-12 font-['Bebas_Neue'] text-2xl text-[#0A0E27] whitespace-nowrap tracking-[2px]">
                LIVE CLASSES
                <div className="w-2 h-2 bg-[#0A0E27] rotate-45" />
              </div>
              <div className="flex items-center gap-4 px-12 font-['Bebas_Neue'] text-2xl text-[#0A0E27] whitespace-nowrap tracking-[2px]">
                PERSONAL TRAINERS
                <div className="w-2 h-2 bg-[#0A0E27] rotate-45" />
              </div>
              <div className="flex items-center gap-4 px-12 font-['Bebas_Neue'] text-2xl text-[#0A0E27] whitespace-nowrap tracking-[2px]">
                OUTDOOR & ONLINE TRAINERS
                <div className="w-2 h-2 bg-[#0A0E27] rotate-45" />
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Hero;