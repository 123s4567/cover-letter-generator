interface MonochromeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function MonochromeButton({ children, className = "", ...props }: MonochromeButtonProps) {
  return (
    <button
      className={`bg-black text-white px-6 py-3 font-mono font-bold tracking-widest hover:bg-monochrome-800 active:bg-monochrome-400 transition-colors uppercase flex items-center justify-center gap-2 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
