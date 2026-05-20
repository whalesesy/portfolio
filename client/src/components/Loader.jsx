import { motion } from 'framer-motion';

function Loader() {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full py-10 bg-transparent">
      <motion.div
        animate={{
          scale: [1, 2, 2, 1, 1],
          rotate: [0, 0, 180, 180, 0],
          borderRadius: ["0%", "0%", "50%", "50%", "0%"]
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          times: [0, 0.2, 0.5, 0.8, 1],
          repeat: Infinity,
          repeatDelay: 1
        }}
        className="w-12 h-12 border-2 border-cyan-400 border-t-purple-500 shadow-[0_0_15px_rgba(34,211,238,0.5)]"
      />
      <motion.p 
        initial={{ opacity: 0.3 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        className="mt-6 text-sm font-mono text-cyan-400 tracking-widest"
      >
        ACCESSING SECURE DATA...
      </motion.p>
    </div>
  );
}

export default Loader;
