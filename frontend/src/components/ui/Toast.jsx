import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, x: '-50%' }}
        animate={{ opacity: 1, y: 0, x: '-50%' }}
        exit={{ opacity: 0, y: 20, x: '-50%' }}
        className={`fixed bottom-4 left-1/2 z-50 flex items-center gap-3 rounded-lg px-4 py-3 shadow-lg ${
          type === 'success' ? 'bg-surface border border-accent/30 text-primary' : 'bg-red-900/80 border border-red-500/30 text-white'
        }`}
      >
        {type === 'success' ? <CheckCircle className="w-5 h-5 text-accent" /> : <XCircle className="w-5 h-5 text-red-400" />}
        <p className="text-sm font-medium">{message}</p>
        <button onClick={onClose} className="ml-2 text-muted hover:text-primary transition-colors">
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default Toast;
