import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md font-mono font-semibold tracking-wide uppercase transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff88]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050706] disabled:pointer-events-none disabled:opacity-50 cursor-pointer relative",
  {
    variants: {
      variant: {
        default:
          "bg-[#00ff88] text-[#050706] hover:bg-[#33ffaa] hover:-translate-y-px shadow-[0_0_0_1px_rgba(0,255,136,0.5),0_8px_24px_rgba(0,255,136,0.25)] hover:shadow-[0_0_0_1px_rgba(0,255,136,0.7),0_8px_32px_rgba(0,255,136,0.4)]",
        outline:
          "border border-[#1a2422] bg-[#0d1110]/60 text-[#d9f5e4] hover:border-[#00ff88]/60 hover:text-[#00ff88] hover:bg-[#00ff88]/[0.04] backdrop-blur-sm",
        ghost:
          "text-[#6c8a7a] hover:text-[#00ff88] hover:bg-[#00ff88]/[0.06]",
        danger:
          "bg-[#ff5eaa]/10 border border-[#ff5eaa]/30 text-[#ff5eaa] hover:bg-[#ff5eaa]/20",
      },
      size: {
        sm: "text-[11px] px-3.5 py-2",
        default: "text-xs px-5 py-2.5",
        lg: "text-sm px-7 py-3.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export default Button;
