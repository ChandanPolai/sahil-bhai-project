import React from 'react';

function About() {
  return (
    <div className="bg-[#0A0E27] py-20 px-[5%] relative overflow-hidden">
      {/* Custom Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Oswald:wght@400;600;700&family=Poppins:wght@300;400;500;600;700&display=swap');
        
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        
        .animate-fadeInLeft { animation: fadeInLeft 0.8s ease-out both; }
        .animate-fadeInRight { animation: fadeInRight 0.8s ease-out both; }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out both; }
        .animate-scaleIn { animation: scaleIn 0.6s ease-out both; }
      `}</style>

      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(90deg, rgba(212, 255, 0, 0.05) 1px, transparent 1px), linear-gradient(rgba(212, 255, 0, 0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* Background Text */}
      <div className="absolute top-10 right-0 font-['Bebas_Neue'] text-[12rem] text-white/[0.02] leading-none pointer-events-none select-none">
        ABOUT US
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Images Grid */}
          <div className="relative animate-fadeInLeft">
            {/* Image Grid Container */}
            <div className="grid grid-cols-2 gap-4">
              {/* Large Image - Top Left */}
              <div className="col-span-1 row-span-2 relative group overflow-hidden rounded-2xl">
                <img 
                  src="https://html.awaikenthemes.com/fitwell/images/about-img-1.jpg"
                  alt="Fitness training"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Small Image - Top Right */}
              <div className="relative group overflow-hidden rounded-2xl h-48">
                <img 
                  src="https://html.awaikenthemes.com/fitwell/images/about-img-2.jpg"
                  alt="Training session"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Small Image - Bottom Right */}
              <div className="relative group overflow-hidden rounded-2xl h-48">
                <img 
                  src="https://html.awaikenthemes.com/fitwell/images/about-img-3.jpg"
                  alt="Workout routine"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-8 -left-8 w-32 h-32 border-4 border-[#D4FF00] rounded-full opacity-20 -z-10" />
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-[#D4FF00]/10 rounded-full blur-2xl -z-10" />
          </div>

          {/* Right Side - Content */}
          <div className="animate-fadeInRight">
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-[#D4FF00]" />
              <span className="text-[#D4FF00] font-['Oswald'] text-sm uppercase tracking-wider font-semibold">
                About Us
              </span>
            </div>

            {/* Main Title */}
            <h2 className="font-['Bebas_Neue'] text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] text-white mb-4 tracking-wide">
              EMPOWERING YOU TO ACHIEVE<br />
              <span className="text-[#D4FF00]">YOUR FITNESS</span> GOALS
            </h2>

            {/* Description */}
            <p className="text-white/70 text-base leading-relaxed mb-8 max-w-xl">
              We believe fitness is more than just a workout—it's a lifestyle. With top-of-the-line facilities, certified trainers, and a supportive community, we're here to inspire and guide you every step of the way.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {/* Feature 1 */}
              <div className="animate-scaleIn" style={{animationDelay: '0.1s'}}>
                <div className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#D4FF00]/10 rounded-lg flex items-center justify-center group-hover:bg-[#D4FF00] transition-colors duration-300">
                    <span className="text-[#D4FF00] text-xl group-hover:text-[#0A0E27] transition-colors duration-300">⚡</span>
                  </div>
                  <div>
                    <h3 className="text-white font-['Oswald'] text-lg font-semibold mb-1">Personal Trainer</h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      Achieve your fitness goals with the guidance of our certified trainers.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="animate-scaleIn" style={{animationDelay: '0.2s'}}>
                <div className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#D4FF00]/10 rounded-lg flex items-center justify-center group-hover:bg-[#D4FF00] transition-colors duration-300">
                    <span className="text-[#D4FF00] text-xl group-hover:text-[#0A0E27] transition-colors duration-300">⚡</span>
                  </div>
                  <div>
                    <h3 className="text-white font-['Oswald'] text-lg font-semibold mb-1">Cardio Programs</h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      From steady-state runs to interval sprints, our treadmill programs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="animate-scaleIn" style={{animationDelay: '0.3s'}}>
                <div className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#D4FF00]/10 rounded-lg flex items-center justify-center group-hover:bg-[#D4FF00] transition-colors duration-300">
                    <span className="text-[#D4FF00] text-xl group-hover:text-[#0A0E27] transition-colors duration-300">⚡</span>
                  </div>
                  <div>
                    <h3 className="text-white font-['Oswald'] text-lg font-semibold mb-1">Quality Equipment</h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      Our gym is equipped with the latest cardio & strength machines.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="animate-scaleIn" style={{animationDelay: '0.4s'}}>
                <div className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#D4FF00]/10 rounded-lg flex items-center justify-center group-hover:bg-[#D4FF00] transition-colors duration-300">
                    <span className="text-[#D4FF00] text-xl group-hover:text-[#0A0E27] transition-colors duration-300">⚡</span>
                  </div>
                  <div>
                    <h3 className="text-white font-['Oswald'] text-lg font-semibold mb-1">Healthy Nutritions</h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      Fuel your fitness journey with customized meal plans for you.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="animate-fadeInUp" style={{animationDelay: '0.5s'}}>
              <button className="bg-[#D4FF00] text-[#0A0E27] border-none px-8 py-4 rounded-full font-semibold text-base cursor-pointer relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(212,255,0,0.5)] flex items-center gap-3 group">
                <span>More About Us</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;