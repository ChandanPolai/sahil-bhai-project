import React from 'react';

function Whyus() {
  const features = [
    {
      number: '01',
      title: 'Personalized Fitness Plans',
      description: 'We tailor every workout to fit your unique goals and fitness level ensuring that you make the most progress.'
    },
    {
      number: '02',
      title: 'Results-Driven Focus',
      description: 'Everything we do is designed to help you achieve measurable results, whether you\'re aiming for weight loss.'
    },
    {
      number: '03',
      title: 'State-Of-The-Art Equipment',
      description: 'We provide the latest in gym equipment, from cardio machines to free weights, designed to support every type.'
    }
  ];

  return (
    <div className="bg-[#0A0E27] py-20 px-[5%] relative overflow-hidden">
      {/* Custom Animations */}
      <style>{`
        @import url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2LAgJzugB9NppOwpi35eauJrRWhRE9pCA0g&s');
        
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-fadeInLeft { animation: fadeInLeft 0.8s ease-out both; }
        .animate-fadeInRight { animation: fadeInRight 0.8s ease-out both; }
        .animate-scaleIn { animation: scaleIn 0.6s ease-out both; }
        .animate-rotate { animation: rotate 20s linear infinite; }
      `}</style>

      {/* Background Text */}
      <div className="absolute top-10 left-0 font-['Bebas_Neue'] text-[10rem] lg:text-[12rem] text-white/[0.02] leading-none pointer-events-none select-none">
        WHY US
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <div className="animate-fadeInLeft">
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 border-2 border-[#D4FF00] rounded-sm" />
              <span className="text-[#D4FF00] font-['Oswald'] text-sm uppercase tracking-wider font-semibold">
                Why Choose Us
              </span>
            </div>

            {/* Main Title */}
            <h2 className="font-['Bebas_Neue'] text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] text-white mb-6 tracking-wide">
              ELEVATE FITNESS WITH THE <span className="text-[#D4FF00]">BEST<br />WAY</span> POSSIBLE
            </h2>

            {/* Description */}
            <p className="text-white/70 text-base leading-relaxed mb-10 max-w-xl">
              We offer a fitness journey that's tailored to your goals, supported by professional trainers and a welcoming community. Whether it's weight loss, strength building, or overall wellness, our proven methods.
            </p>

            {/* Features List */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div 
                  key={feature.number}
                  className="flex gap-4 group animate-scaleIn"
                  style={{animationDelay: `${index * 0.15}s`}}
                >
                  {/* Number Badge */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center font-['Oswald'] text-white/50 font-semibold group-hover:border-[#D4FF00] group-hover:text-[#D4FF00] transition-all duration-300">
                    {feature.number}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-white font-['Oswald'] text-xl font-semibold mb-2 group-hover:text-[#D4FF00] transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Image Grid */}
          <div className="relative animate-fadeInRight">
            {/* Images Grid */}
            <div className="grid grid-cols-2 gap-4">
              {/* Top Left - Large Image */}
              <div className="relative group overflow-hidden rounded-2xl">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ5CBprnRrCs4mVXsv6J7mKxaCPer3SGz0Uw&s"
                  alt="Gym training"
                  className="w-full h-[250px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27]/50 to-transparent" />
              </div>

              {/* Top Right - Image */}
              <div className="relative group overflow-hidden rounded-2xl">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLoZPkDDmhOpO2FyXoJQ7fEDJ7QxKJV8ObeQ&s"
                  alt="Strength training"
                  className="w-full h-[250px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27]/50 to-transparent" />
              </div>

              {/* Bottom Left - Image */}
              <div className="relative group overflow-hidden rounded-2xl">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFu_9dA94v1M6xMLmungvanxd6O43_ZiI-jw&s"
                  alt="Fitness equipment"
                  className="w-full h-[250px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27]/50 to-transparent" />
              </div>

              {/* Bottom Right - Image */}
              <div className="relative group overflow-hidden rounded-2xl">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ77I9ShFZvM3CgVwvsrr6F93jLLWwPfCOU_Q&s"
                  alt="Personal training"
                  className="w-full h-[250px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27]/50 to-transparent" />
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="relative w-32 h-32">
                {/* Rotating Border */}
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#D4FF00] border-r-[#D4FF00] animate-rotate" />
                
                {/* Center Circle */}
                <div className="absolute inset-2 bg-[#D4FF00] rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(212,255,0,0.5)]">
                  <div className="text-center">
                    <div className="text-[#0A0E27] text-2xl mb-1">✈️</div>
                    <div className="text-[#0A0E27] font-['Oswald'] text-[10px] uppercase tracking-wider font-semibold leading-tight">
                      Contact Us Now<br />And Start<br />Your Fitness
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#D4FF00]/10 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-[#D4FF00]/10 rounded-full blur-2xl -z-10" />
          </div>
        </div>
      </div>

      {/* Bottom Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#D4FF00]/5 rounded-full blur-[100px]" />
    </div>
  );
}

export default Whyus;