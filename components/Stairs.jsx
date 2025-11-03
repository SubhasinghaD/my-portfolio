import {animate, motion} from "framer-motion"

//variants

const stairsAnimation = {

    initial: {
        top: "100%",
    },
    animate: {
        top: "100%",
    },
    exit: {
        top: ["0%", "100%"],
    },

};
// calculate the reverse index for staggered delay

const reverseIndex =(index)=>{
    const totalSteps = 8; // total number of steps
    return totalSteps - index -1;
};

const Stairs = () => {
  return (
    <>
      {/* render 6 motion divs, each representing a step of the stairs.
Each div will have the same animation defined by the stairsAnimation object.
The delay for each div is calculated sinamically based on it's reversed index,
creating a staggered effect with decreasing delay for each subsequent step.
*/}
     
           
      {[...Array(8)].map((_, index) => {
        return (
        <motion.div
          key={index}
          variants={stairsAnimation}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{
            duration: 0.4,
            ease: "easeInOut",
            delay: reverseIndex(index) * 0.1,
          }}
          style={{ backgroundColor: "#3b3b3f" }}
            className="h-full w-full relative"
        />
      );
}) }

    </>
  );
};
export default Stairs
