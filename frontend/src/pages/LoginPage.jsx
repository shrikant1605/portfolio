import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import Toast from '../components/ui/Toast';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [slowWarning, setSlowWarning] = useState(false);
  const [toast, setToast] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  // Show "waking up server" message if request takes > 6 seconds
  useEffect(() => {
    let timer;
    if (isLoading) {
      timer = setTimeout(() => setSlowWarning(true), 6000);
    } else {
      setSlowWarning(false);
    }
    return () => clearTimeout(timer);
  }, [isLoading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/shrikantlogin/otp');
    } catch (error) {
      setToast({ message: 'Invalid credentials', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-surface p-8 rounded-2xl border border-border shadow-2xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold font-mono tracking-tight mb-2">
            System<span className="text-accent">.login()</span>
          </h1>
          <p className="text-muted text-sm">Restricted access area.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-muted mb-2 font-mono" htmlFor="email">
              {'>'} email
            </label>
            <input
              id="email" type="email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-elevated border border-border rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors font-mono"
              required placeholder="admin@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-muted mb-2 font-mono" htmlFor="password">
              {'>'} password
            </label>
            <input
              id="password" type="password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-elevated border border-border rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors font-mono"
              required placeholder="••••••••"
            />
          </div>

          <button
            type="submit" disabled={isLoading}
            className="w-full bg-accent/10 text-accent border border-accent/20 rounded-lg py-3 font-medium font-mono hover:bg-accent/20 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-accent/40 border-t-accent rounded-full animate-spin" />
                Authenticating...
              </>
            ) : 'Authenticate'}
          </button>
        </form>

        {/* Cold start warning */}
        {slowWarning && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-3 bg-elevated border border-border rounded-lg text-xs font-mono text-muted text-center"
          >
            <span className="text-accent">$</span> Server waking up from sleep — please wait ~30s...
          </motion.div>
        )}

        <div className="mt-8 text-center text-xs text-muted font-mono">Admin Access</div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
