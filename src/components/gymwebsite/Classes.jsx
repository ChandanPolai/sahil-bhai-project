import React, { useState } from 'react';

function Classes() {
  const [activeSlide, setActiveSlide] = useState(1);

  const classes = [
    {
      id: 1,
      title: 'PERSONAL TRAINING',
      image: 'https://thumbs.dreamstime.com/b/muscular-bodybuilder-male-perfect-body-have-workout-posing-gym-attractive-athlete-muscle-body-abs-exercising-229334286.jpg',
      link: '#'
    },
    {
      id: 2,
      title: 'MUSCLE BUILDING',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaWLmdtsilHF5OJ7DR6OoKSxYx7iGLw51hBQ&s',
      link: '#'
    },
    {
      id: 3,
      title: 'NUTRITION PLANS',
      image: 'https://i.insider.com/673e2052192f525898599cac?width=700',
      link: '#'
    }
  ];

  return (
    <div className="bg-[#0F1219] py-20 px-[5%] relative overflow-hidden">
      {/* Custom Animations */}
      <style>{`
        @import url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIptPWWMdywi-rD_u5oX7Ca76EosAT48C1nw&s');
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out both; }
        .animate-scaleIn { animation: scaleIn 0.6s ease-out both; }
      `}</style>

      {/* Background Text */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 font-['Bebas_Neue'] text-[10rem] lg:text-[15rem] text-white/[0.02] leading-none pointer-events-none select-none whitespace-nowrap">
        CLASSES
      </div>

      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(90deg, rgba(212, 255, 0, 0.05) 1px, transparent 1px), linear-gradient(rgba(212, 255, 0, 0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          {/* Section Label */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-[2px] bg-[#D4FF00]" />
            <span className="text-[#D4FF00] font-['Oswald'] text-sm uppercase tracking-wider font-semibold flex items-center gap-2">
              <span className="inline-block w-3 h-3 border-2 border-[#D4FF00] rounded-sm"></span>
              Fitness Class
            </span>
            <div className="w-12 h-[2px] bg-[#D4FF00]" />
          </div>

          {/* Main Title */}
          <h2 className="font-['Bebas_Neue'] text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.1] text-white mb-4 tracking-wide">
            TRANSFORM YOUR BODY WITH OUR<br />
            <span className="text-[#D4FF00]">DYNAMIC FITNESS</span> CLASSES
          </h2>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {classes.map((classItem, index) => (
            <div 
              key={classItem.id}
              className="animate-scaleIn group"
              style={{animationDelay: `${index * 0.15}s`}}
            >
              <div className="relative overflow-hidden rounded-2xl bg-[#1A1E2E] h-[400px] cursor-pointer">
                {/* Image */}
                <div className="absolute inset-0">
                  <img 
                    src={classItem.image}
                    alt={classItem.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27] via-[#0A0E27]/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <h3 className="font-['Bebas_Neue'] text-3xl text-white mb-3 tracking-wider">
                    {classItem.title}
                  </h3>
                  
                  {/* Read More Link */}
                  <a 
                    href={classItem.link}
                    className="inline-flex items-center gap-2 text-[#D4FF00] font-['Oswald'] text-sm font-semibold uppercase tracking-wider group-hover:gap-3 transition-all duration-300"
                  >
                    Read More
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#D4FF00] text-[#0A0E27] group-hover:rotate-45 transition-transform duration-300">
                      →
                    </span>
                  </a>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-2 border-[#D4FF00] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[0, 1, 2, 3].map((dot) => (
            <button
              key={dot}
              onClick={() => setActiveSlide(dot)}
              className={`h-2 rounded-full transition-all duration-300 ${
                dot === activeSlide 
                  ? 'w-8 bg-[#D4FF00]' 
                  : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to slide ${dot + 1}`}
            />
          ))}
        </div>

        {/* Bottom CTA Text */}
        <div className="text-center animate-fadeInUp" style={{animationDelay: '0.6s'}}>
          <p className="text-white/70 text-base">
            Expert guidance for your fitness journey.{' '}
            <a 
              href="#" 
              className="text-[#D4FF00] font-semibold hover:underline transition-all duration-300"
            >
              Join Us Today And Start Transforming!
            </a>
          </p>
        </div>
      </div>

      {/* Decorative Glow Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#D4FF00]/5 rounded-full blur-[100px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-[#D4FF00]/5 rounded-full blur-[100px] -translate-y-1/2" />
    </div>
  );
}

export default Classes;