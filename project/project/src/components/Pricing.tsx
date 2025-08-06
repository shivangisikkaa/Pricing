import React, { useState } from 'react';
import { Users, Building2, Crown, Rocket } from 'lucide-react';
import PricingToggle from './PricingToggle';
import PricingCard from './PricingCard';

const Pricing: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  const pricingPlans = [
    {
      name: 'Starter',
      monthlyPrice: 9,
      yearlyPrice: 86,
      description: 'Perfect for small teams getting started',
      icon: <Users className="w-8 h-8" />,
      gradient: 'from-blue-500 to-cyan-500',
      features: [
        'Up to 5 team members',
        '10 GB storage space',
        'Basic analytics dashboard',
        'Email support',
        'Basic integrations',
        'Mobile app access'
      ],
      buttonText: 'Start Free Trial'
    },
    {
      name: 'Professional',
      monthlyPrice: 29,
      yearlyPrice: 278,
      description: 'Ideal for growing businesses',
      icon: <Rocket className="w-8 h-8" />,
      gradient: 'from-purple-600 to-pink-600',
      features: [
        'Up to 25 team members',
        '100 GB storage space',
        'Advanced analytics & reporting',
        'Priority email & chat support',
        'Advanced integrations & API access',
        'Custom workflows & automation',
        'Team collaboration tools',
        'Advanced security features'
      ],
      buttonText: 'Get Started',
      isPopular: true
    },
    {
      name: 'Enterprise',
      monthlyPrice: 99,
      yearlyPrice: 950,
      description: 'For large organizations with advanced needs',
      icon: <Crown className="w-8 h-8" />,
      gradient: 'from-gray-800 to-gray-900',
      features: [
        'Unlimited team members',
        'Unlimited storage space',
        'Custom analytics & white-labeling',
        '24/7 phone & dedicated support',
        'Custom integrations & SSO',
        'Advanced workflow automation',
        'Enterprise-grade security',
        'Compliance & audit tools',
        'Custom training & onboarding',
        'SLA guarantees'
      ],
      buttonText: 'Contact Sales'
    }
  ];

  return (
    <div className="py-24 px-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-pink-400/20 to-orange-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-cyan-400/10 to-blue-600/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-xl">
            <Building2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-6 leading-tight">
            Choose Your Plan
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Flexible pricing options designed to scale with your business. 
            <span className="font-semibold text-gray-800">Start free</span> and upgrade as you grow.
          </p>
        </div>

        {/* Pricing Toggle */}
        <PricingToggle isYearly={isYearly} onToggle={setIsYearly} />

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-8 relative z-10">
          {pricingPlans.map((plan, index) => (
            <PricingCard
              key={index}
              name={plan.name}
              monthlyPrice={plan.monthlyPrice}
              yearlyPrice={plan.yearlyPrice}
              isYearly={isYearly}
              description={plan.description}
              features={plan.features}
              buttonText={plan.buttonText}
              isPopular={plan.isPopular}
              icon={plan.icon}
              gradient={plan.gradient}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20 relative z-10">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100 max-w-md mx-auto">
            <p className="text-gray-600 mb-6 text-lg">
            Need a custom solution? We're here to help.
          </p>
            <button className="bg-gradient-to-r from-gray-900 to-gray-800 text-white px-8 py-4 rounded-2xl font-bold hover:from-gray-800 hover:to-gray-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Contact Us
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;