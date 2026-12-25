import React from 'react';
import { LucideProps } from 'lucide-react';

interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'asChild'> {
  variant?: 'primary' | 'outline' | 'text';
  size?: 'sm' | 'md' | 'lg';
  iconLeft?: React.ElementType;
  iconRight?: React.ElementType;
  asChild?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  className = '',
  disabled,
  asChild = false,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-medical-teal disabled:opacity-50 disabled:cursor-not-allowed';
  const variants: Record<string, string> = {
    primary: 'bg-deep-navy text-white hover:bg-medical-teal',
    outline: 'border border-soft-gray text-charcoal hover:border-medical-teal hover:text-medical-teal',
    text: 'text-charcoal hover:text-medical-teal',
  };
  const sizes: Record<string, string> = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-8 py-3 text-base',
  };

  if (asChild) {
    const el = React.Children.only(children) as React.ReactElement<any>;
    return React.cloneElement(el, {
      className: `${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${el.props.className || ''}`,
      ...props,
    } as any);
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {iconLeft && React.createElement(iconLeft, { className: 'w-4 h-4' })}
      {children}
      {iconRight && React.createElement(iconRight, { className: 'w-4 h-4' })}
    </button>
  );
};