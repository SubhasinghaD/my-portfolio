import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-base font-semibold ring-offset-white transition-colors bg-[#00ff99] text-[#1c1c22] hover:bg-[#00e187]",

  {
    variants: {
      variant: {
        default:
        {
          accent: `background-color: #00ff99; color: #1c1c22; &:hover { background-color: #00e187; }`,
          primary: `background-color: #1c1c22; color: white;`,
          outline: `border border-[#00ff99] bg-transparent text-accent hover:bg-[#00ff99]`

        },
      },
      size: {
        default: "h-[44px] px-4",
        md: "h-[48px] px-4",
        lg: "h-[56px] px-8 text-sm uppercase tracking-[2px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props} />
  );
})
Button.displayName = "Button"

export { Button, buttonVariants }
