import * as React from "react"

import { cn } from "@/lib/utils"

const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
  "flex min-h-[60px] w-full rounded-md border border-[#3d3d45] bg-[#1c1c22] px-3 py-2 text-sm text-white shadow-sm ring-offset-[#1c1c22] placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff99] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props} />
  );
})
Textarea.displayName = "Textarea"

export { Textarea }
