/* oxlint-disable react/only-export-components */
import React, { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle, Info, Star } from 'lucide-react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showNotification = useCallback((title, message, type = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={20} color="#22C55E" />;
      case 'error':
        return <AlertCircle size={20} color="#EF4444" />;
      case 'achievement':
        return <Star size={20} color="#D4AF37" fill="#D4AF37" />;
      default:
        return <Info size={20} color="#3B82F6" />;
    }
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      <div className="toast-container">
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 56, y: 20, rotate: 2, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, x: 48, y: -8, scale: 0.94, transition: { duration: 0.16 } }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="toast glass-panel"
              style={{
                borderLeft: `4px solid ${
                  t.type === 'success'
                    ? '#22C55E'
                    : t.type === 'error'
                    ? '#EF4444'
                    : t.type === 'achievement'
                    ? '#D4AF37'
                    : '#3B82F6'
                }`,
              }}
            >
              <motion.span
                initial={{ scale: 0.6, rotate: -14 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 520, damping: 16 }}
                style={{ display: 'inline-flex', flexShrink: 0 }}
              >
                {getIcon(t.type)}
              </motion.span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{t.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>{t.message}</div>
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => removeToast(t.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                &times;
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);
export default NotificationContext;
