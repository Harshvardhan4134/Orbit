import { motion } from "framer-motion";

export function OrbitAvatar({ size = "md", isThinking = false }: { size?: "sm" | "md" | "lg"; isThinking?: boolean }) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-24 h-24",
  };

  return (
    <div className={`relative flex items-center justify-center ${sizeClasses[size]}`}>
      <motion.div
        className="absolute inset-0 bg-gradient-to-tr from-orange-400 to-amber-300 rounded-full opacity-80"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.8, 0.6, 0.8],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Core */}
      <div className="relative z-10 w-[70%] h-[70%] bg-white rounded-full flex items-center justify-center shadow-sm">
        <div className="w-[60%] h-[60%] bg-gradient-to-br from-orange-500 to-amber-600 rounded-full" />
      </div>

      {/* Orbit Ring 1 */}
      <motion.div
        className="absolute w-full h-full border-[2px] border-orange-200 rounded-full"
        style={{ borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Orbit Ring 2 */}
      {isThinking && (
         <motion.div
         className="absolute w-[120%] h-[120%] border-[2px] border-amber-200/50 rounded-full"
         style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }}
         animate={{ rotate: -360 }}
         transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
       />
      )}
    </div>
  );
}
