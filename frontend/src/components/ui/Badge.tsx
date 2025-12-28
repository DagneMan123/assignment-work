import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md';
  rounded?: 'full' | 'lg';
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', rounded = 'full', children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center font-medium";
    
    const variants = {
      default: "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200",
      primary: "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300",
      secondary: "bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300",
      success: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300",
      warning: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300",
      danger: "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300",
    };

    const sizes = {
      sm: "px-2 py-0.5 text-xs",
      md: "px-3 py-1 text-sm",
    };

    const roundedClasses = {
      full: "rounded-full",
      lg: "rounded-lg",
    };

    return (
      <span
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          roundedClasses[rounded],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export default Badge;