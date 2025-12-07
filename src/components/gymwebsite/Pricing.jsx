import React from 'react';

function Pricing() {
  const plans = [
    {
      id: 1,
      name: 'WEEKLY PASS',
      price: '$19',
      period: '/Week',
      badge: 'MOST POPULAR',
      features: [
        'Fitness Floor & Cardio',
        '30-Minute Consultation',
        'Club 360 Class',
        '50% Off On Guest Passes',
        'Staffed Hours Only'
      ]
    },
    {
      id: 2,
      name: 'MONTHLY PASS',
      price: '$39',
      period: '/Month',
      badge: null,
      features: [
        'Fitness Floor & Cardio',
        '30-Minute Consultation',
        'Club 360 Class',
        '50% Off On Guest Passes',
        'Staffed Hours Only'
      ]
    },
    {
      id: 3,
      name: 'YEARLY PASS',
      price: '$199',
      period: '/Year',
      badge: null,
      features: [
        'Fitness Floor & Cardio',
        '30-Minute Consultation',
        'Club 360 Class',
        '50% Off On Guest Passes',
        'Staffed Hours Only'
      ]
    }
  ];

  const benefits = [
    { icon: '✓', text: 'Get 30 day free trial' },
    { icon: '○', text: 'No any hidden fees pay' },
    { icon: '⏰', text: 'You can cancel anytime' }
  ];

  return (
    <div className="bg-[#0F1219] py-20 px-[5%] relative overflow-hidden">
      {/* Custom Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Oswald:wght@400;600;700&family=Poppins:wght@300;400;500;600;700&display=swap');
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        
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

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="font-['Bebas_Neue'] text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.1] text-white mb-4 tracking-wide">
            TRANSFORM YOUR BODY WITH OUR<br />
            <span className="text-[#D4FF00]">DYNAMIC FITNESS</span> CLASSES
          </h2>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div 
              key={plan.id}
              className="animate-scaleIn"
              style={{animationDelay: `${index * 0.15}s`}}
            >
              <div className="bg-[#1A1E2E] rounded-2xl p-8 relative overflow-hidden group hover:bg-[#202535] transition-all duration-300 h-full">
                {/* Popular Badge */}
                {plan.badge && (
                  <div className="absolute -right-10 top-8 bg-[#D4FF00] text-[#0A0E27] px-12 py-2 rotate-45 font-['Oswald'] text-xs font-bold uppercase tracking-wider">
                    {plan.badge}
                  </div>
                )}

                {/* Plan Name */}
                <h3 className="font-['Oswald'] text-white text-xl font-semibold mb-6 uppercase tracking-wide">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="font-['Bebas_Neue'] text-[#D4FF00] text-6xl leading-none">
                      {plan.price}
                    </span>
                    <span className="text-white/60 text-lg font-['Poppins']">
                      {plan.period}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-white/70 text-sm">
                      <span className="text-[#D4FF00] mt-0.5 flex-shrink-0">→</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className="w-full bg-[#D4FF00] text-[#0A0E27] border-none px-8 py-4 rounded-full font-semibold text-base cursor-pointer relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(212,255,0,0.5)] flex items-center justify-center gap-3 group/btn">
                  <span>Get Membership</span>
                  <span className="group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="flex flex-wrap justify-center gap-8 lg:gap-16 animate-fadeInUp" style={{animationDelay: '0.6s'}}>
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#D4FF00]/10 flex items-center justify-center text-[#D4FF00]">
                {benefit.icon}
              </div>
              <span className="text-white/70 text-sm font-['Poppins']">
                {benefit.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#D4FF00]/5 rounded-full blur-[100px]" />
    </div>
  );
}

export default Pricing;