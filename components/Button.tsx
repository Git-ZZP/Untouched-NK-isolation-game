import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'success';
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  size = 'md',
  className = '', 
  ...props 
}) => {
  const baseStyles = "font-bold rounded-2xl border-2 border-comic-dark transition-all duration-100 transform active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none";
  
  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm shadow-comic-hover",
    md: "px-6 py-3 text-base shadow-comic",
    lg: "px-8 py-4 text-xl shadow-comic",
  };

  const variants = {
    primary: "bg-medical-400 hover:bg-medical-300 text-white",
    secondary: "bg-white hover:bg-slate-50 text-slate-800",
    danger: "bg-red-400 hover:bg-red-300 text-white",
    outline: "bg-transparent border-dashed text-slate-600 hover:bg-slate-100",
    success: "bg-green-400 hover:bg-green-300 text-white"
  };

  return (
    <button 
      className={`${baseStyles} ${sizeStyles[size]} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};