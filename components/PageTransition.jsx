"use client";
import { AnimatePresence, motion} from "framer-motion";
import { usePathname } from "next/navigation";


const PageTransition = ({children}) => {
    const pathname = usePathname();
  return (
    <AnimatePresence mode="wait" initial={false}>
        <div key={pathname}>
            <motion.div 
            initial={{opacity: 1}}
            animate={{opacity: 0, transition: {delay:0.8, duration: 0.4, ease: "easeInOut"}}}
            className=" h-screen w-screen fixed top-0 pointer-events-none"
            style={{ backgroundColor: "#1c1c22" }}
            />
      {children}
      </div>
    </ AnimatePresence>
  )
}

export default PageTransition
