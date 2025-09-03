import React from 'react';
import { CheckCircle } from 'lucide-react';

const SuccessAnimation = ({ 
  show, 
  title, 
  subtitle, 
  progressWidth = 0 
}) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-gradient-to-r from-red-500 to-red-800 rounded-2xl p-8 shadow-2xl">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <CheckCircle className="w-16 h-16 text-white" />
            <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
          </div>
          <div>
            <h3 className="font-oswald text-2xl font-bold text-white mb-2">
              {title}
            </h3>
            <p className="font-montserrat text-white/90">
              {subtitle}
            </p>
            <p className="font-montserrat text-white/80 text-sm mt-2">
              Redirigiendo...
            </p>
          </div>
        </div>
        
        {/* Barra de progreso */}
        <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-white h-full rounded-full transition-all duration-[2400ms] ease-linear"
            style={{ width: `${progressWidth}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default SuccessAnimation;