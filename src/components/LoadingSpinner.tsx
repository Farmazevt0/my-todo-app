import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export const Loading = () => {
  return (
    <div className="loading-container">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      >
        <Loader2 size={40} color="#6366f1" />
      </motion.div>
      <p>Синхронизация...</p>
    </div>
  );
};