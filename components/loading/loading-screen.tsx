"use client";

import { motion, AnimatePresence } from "framer-motion";

type LoadingScreenProps = {
  loading: boolean;
};

export function LoadingScreen({ loading }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#08080B]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center">
            <motion.div
              className="mx-auto h-3 w-3 rounded-full bg-violet-500"
              animate={{
                scale: [1, 1.8, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.2,
              }}
            />

            <motion.h1
              className="mt-8 font-heading text-4xl font-bold text-white"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Temi Titiloye
            </motion.h1>

            <motion.p
              className="mt-3 text-slate-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Building invisible systems...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}