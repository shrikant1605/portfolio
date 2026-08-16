import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import Toast from '../components/ui/Toast';

const OtpPage = () => {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const { verifyOtp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await verifyOtp(otp);
      navigate('/admin/dashboard');
    } catch (error) {
      setToast({ message: 'Invalid OTP', type: 'error' });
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
          <h1 className="text-2xl font-bold font-mono tracking-tight mb-2">2FA<span className="text-accent">_Required</span></h1>
          <p className="text-muted text-sm">A verification code was sent to your registered email.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-muted mb-2 font-mono text-center" htmlFor="otp">
              {'>'} enter_code
            </label>
            <input
              id="otp"
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              className="w-full bg-elevated border border-border rounded-lg px-4 py-4 text-primary text-center text-2xl tracking-[1em] focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors font-mono placeholder:tracking-normal"
              required
              placeholder="000000"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || otp.length !== 6}
            className="w-full bg-accent/10 text-accent border border-accent/20 rounded-lg py-3 font-medium font-mono hover:bg-accent/20 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Verifying...' : 'Verify'}
          </button>
        </form>
        
        <div className="mt-8 text-center text-sm font-mono">
          <button onClick={() => navigate('/shrikantlogin')} className="text-muted hover:text-accent transition-colors">
            Resend Code
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default OtpPage;
