import React from 'react';

interface LogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

const Logo: React.FC<LogoProps> = ({ className, iconClassName, textClassName }) => {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`text-emerald-500 ${iconClassName}`}
      >
        <path
          d="M15 15.5C15 18.5376 12.5376 21 9.5 21C6.46243 21 4 18.5376 4 15.5C4 12.4624 6.46243 10 9.5 10C11.1695 10 12.6648 10.662 13.7503 11.7503L17 8.5L18.5 10L15.25 13.25C15.587 13.9288 15.8344 14.6811 15.9458 15.5H15Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13 3L15.5 5.5L13 8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`font-bold text-slate-900 tracking-tight ${textClassName}`}>
        Clic & Crée
      </span>
    </div>
  );
};

export default Logo;
