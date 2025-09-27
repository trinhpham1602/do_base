import React from "react";
import { twMerge } from "tailwind-merge";

// Define props to extend all native button attributes
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "lg" | "dafault"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = 'dafault', className, ...props }, ref) => {

    const baseStyles =
      "inline-flex items-center justify-center whitespace-nowrap rounded-lg font-bold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed border border-transparent text-white text-sm px-4";

    const variants: Record<typeof variant, string> = {
      primary:
        "bg-green-500 text-white hover:bg-green-600 disabled:bg-green-300",
      secondary:
        "bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:bg-gray-100",
      danger: "bg-red-500 text-white hover:bg-red-600 disabled:bg-pink-300",
    };

    const sizes: Record<typeof size, string> = {
      sm: "h-6",
      lg: "h-9",
      dafault: "h-8",
    };

    return (
      <button
        ref={ref}
        className={twMerge(
          baseStyles,
          variants[variant],
          sizes[size],
          className
        )}
        {...props} // passes through all native <button> props
      />
    );
  }
);

Button.displayName = "Button";
