import { ChevronDown } from "lucide-react";

import { motion } from "framer-motion";


export function ScrollIndicator() {
  return (
    <div className="scroll-indicator">
      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.6,
        }}
      >
        <span className="mb-2 text-sm tracking-widest uppercase">
          Scroll
        </span>
      
        <ChevronDown className="h-5 w-5" />
      </motion.div>
    </div>
  );
}