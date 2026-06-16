import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface IconButtonProps {
  icon: LucideIcon;
  onClick?: () => void;
  className?: string;
  badge?: number;
  variant?: 'default' | 'ghost';
}

export const IconButton: React.FC<IconButtonProps> = ({ 
  icon: Icon, 
  onClick, 
  className = '',
  badge,
  variant = 'default'
}) => {
  const baseStyles = "relative p-2 rounded-full transition-colors";
  const variantStyles = variant === 'ghost' 
    ? "hover:bg-white/10" 
    : "hover:bg-gray-100";

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      <Icon className="w-6 h-6" />
      {badge !== undefined && badge > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
          {badge}
        </span>
      )}
    </button>
  );
};