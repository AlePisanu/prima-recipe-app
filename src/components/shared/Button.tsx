import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "like" | "dislike" | "underline";
  isLoading?: boolean;
}

export const Button = ({
  children,
  variant = "primary",
  isLoading,
  className = "",
  ...props
}: ButtonProps) => {
  const baseStyles =
    "px-6 py-2.5 rounded-lg font-semibold transition-all active:scale-95 flex items-center justify-center disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50",
    like: "bg-green-600 text-white hover:bg-green-700 shadow-sm",
    dislike: "bg-orange-600 text-white hover:bg-red-700 shadow-sm",
    underline: "text-gray-400 underline hover:text-blue-800",
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  return (
    <button className={combinedClasses} disabled={isLoading} {...props}>
      {isLoading ? (
        <span className="mr-2 h-4 w-4 rounded-full border-2 border-white border-t-transparent"></span>
      ) : null}
      {children}
    </button>
  );
};
