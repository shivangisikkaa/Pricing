import React from 'react';

interface PricingToggleProps {
  isYearly: boolean;
  onToggle: (isYearly: boolean) => void;
}

const PricingToggle: React.FC<PricingToggleProps> = ({ isYearly, onToggle }) => {
  return (
    <div className="flex items-center justify-center gap-6 mb-16">
      <span className={`text-lg font-medium transition-colors duration-300 ${
        !isYearly ? 'text-gray-900' : 'text-gray-400'
      }`}>
        Monthly
      </span>
      
      <button
        onClick={() => onToggle(!isYearly)}
        className={`relative inline-flex h-8 w-14 items-center rounded-full transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 shadow-lg ${
          isYearly 
            ? 'bg-gradient-to-r from-blue-500 to-purple-600 shadow-blue-500/30' 
            : 'bg-gray-200 hover:bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-6 w-6 transform rounded-full bg-white transition-all duration-300 shadow-lg ${
            isYearly ? 'translate-x-7 shadow-purple-200' : 'translate-x-1 shadow-gray-300'
          }`}
        />
      </button>
      
      <div className="flex items-center gap-2">
        <span className={`text-lg font-medium transition-colors duration-300 ${
          isYearly ? 'text-gray-900' : 'text-gray-400'
        }`}>
          Yearly
        </span>
        {isYearly && (
          <span className="bg-gradient-to-r from-emerald-400 to-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
            Save 20%
          </span>
        )}
      </div>
    </div>
  );
};

export default PricingToggle;