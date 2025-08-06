import React from 'react';
import { Check, Star, Sparkles, Zap } from 'lucide-react';

interface PricingCardProps {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  isYearly: boolean;
  isPopular?: boolean;
  features: string[];
  buttonText?: string;
  description: string;
  icon?: React.ReactNode;
  gradient?: string;
}

const PricingCard: React.FC<PricingCardProps> = ({
  name,
  monthlyPrice,
  yearlyPrice,
  isYearly,
  isPopular = false,
  features,
  buttonText = 'Get Started',
  description,
  icon,
  gradient = 'from-blue-600 to-purple-600'
}) => {
  const currentPrice = isYearly ? yearlyPrice : monthlyPrice;
  const originalYearlyPrice = monthlyPrice * 12;
  const savings = originalYearlyPrice - yearlyPrice;

  return (
    <div className={`relative rounded-3xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 ${
      isPopular
        ? `bg-gradient-to-br ${gradient} p-[3px] shadow-2xl hover:shadow-purple-500/40 animate-pulse`
        : 'bg-white shadow-xl hover:shadow-2xl border border-gray-100 hover:border-gray-200'
    }`}>
      {isPopular && (
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-gradient-to-r from-orange-400 via-pink-500 to-red-500 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg animate-bounce">
            <Sparkles className="w-4 h-4" />
            Most Popular
            <Star className="w-4 h-4 fill-current" />
          </div>
        </div>
      )}
      
      <div className={`rounded-2xl p-8 h-full flex flex-col ${
        isPopular ? 'bg-white rounded-3xl' : ''
      }`}>
        <div className="text-center mb-8 relative">
          {icon && (
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
              isPopular 
                ? `bg-gradient-to-br ${gradient} text-white shadow-lg` 
                : 'bg-gray-100 text-gray-600'
            }`}>
              {icon}
            </div>
          )}
          
          <h3 className={`text-2xl font-bold mb-2 ${
            isPopular ? 'text-gray-900' : 'text-gray-900'
          }`}>
            {name}
          </h3>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">{description}</p>
          
          <div className="mb-6">
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-6xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                ${currentPrice}
              </span>
              <span className="text-gray-500 font-medium">
                /{isYearly ? 'year' : 'month'}
              </span>
            </div>
            
            {isYearly && savings > 0 && (
              <div className="mt-3">
                <span className="text-sm text-gray-400 line-through">
                  ${originalYearlyPrice}/year
                </span>
                <span className="ml-2 text-sm bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent font-bold">
                  Save ${savings}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 mb-8">
          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3 group">
                <div className={`rounded-full p-1.5 flex-shrink-0 transition-all duration-300 ${
                  isPopular 
                    ? 'bg-gradient-to-r from-blue-100 to-purple-100 group-hover:from-blue-200 group-hover:to-purple-200' 
                    : 'bg-gray-100 group-hover:bg-gray-200'
                }`}>
                  <Check className={`w-3.5 h-3.5 ${
                    isPopular ? 'text-blue-600' : 'text-gray-600'
                  }`} />
                </div>
                <span className="text-gray-700 text-sm leading-relaxed group-hover:text-gray-900 transition-colors duration-300">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <button
          className={`w-full py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl relative overflow-hidden group ${
            isPopular
              ? `bg-gradient-to-r ${gradient} text-white shadow-lg hover:shadow-2xl`
              : 'bg-gray-900 text-white hover:bg-gray-800 shadow-lg hover:shadow-xl'
          }`}
        >
          <span className="relative z-10">{buttonText}</span>
          {isPopular && (
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          )}
        </button>
      </div>
    </div>
  );
};

export default PricingCard;