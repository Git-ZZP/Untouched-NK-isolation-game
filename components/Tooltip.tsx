import React, { useState } from 'react';
import { Info } from 'lucide-react';

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({ content, title, children, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onClick={() => setIsVisible(!isVisible)} // Toggle on click for mobile
    >
      {children}
      {isVisible && (
        <div className="absolute z-50 w-64 p-3 mt-2 text-sm text-left bg-slate-800 text-white rounded-lg shadow-xl -translate-x-1/2 left-1/2 bottom-full mb-2 animate-in fade-in zoom-in-95 duration-200 pointer-events-none">
          {title && <div className="font-bold text-medical-200 mb-1">{title}</div>}
          <div className="leading-relaxed">{content}</div>
          <div className="absolute w-3 h-3 bg-slate-800 rotate-45 left-1/2 -translate-x-1/2 -bottom-1.5"></div>
        </div>
      )}
    </div>
  );
};

export const InfoIconTooltip: React.FC<{ title: string; content: string }> = ({ title, content }) => (
  <Tooltip title={title} content={content}>
    <Info className="w-4 h-4 text-medical-500 hover:text-medical-700 cursor-help" />
  </Tooltip>
);
