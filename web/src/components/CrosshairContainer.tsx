import React from 'react';

interface CrosshairContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CrosshairContainer: React.FC<CrosshairContainerProps> = ({ children, className = "", ...props }) => {
  return (
    <div 
      className={`crosshair crosshair-tl crosshair-tr crosshair-bl crosshair-br border border-dashed border-surface-variant flex flex-col items-center justify-center p-8 bg-surface-container-lowest hover:bg-surface-container-low hover:border-on-surface transition-none cursor-pointer group ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
