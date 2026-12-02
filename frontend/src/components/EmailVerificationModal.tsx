import React, { useState } from 'react';
import { Mail, ShieldCheck, CheckCircle2, X, RefreshCw } from 'lucide-react';

interface EmailVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  email: string;
  onVerified: () => void;
}

export const EmailVerificationModal: React.FC<EmailVerificationModalProps> = ({
  isOpen,
  onClose,
  email,
  onVerified
}) => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value.slice(-1);
    }
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setErrorMsg('');

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = () => {
    const fullCode = code.join('');
    if (fullCode.length < 6) {
      setErrorMsg('Please enter the complete 6-digit code');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onVerified();
        onClose();
      }, 1200);
    }, 800);
  };

  const handleFillDemoCode = () => {
    setCode(['7', '2', '9', '4', '1', '5']);
    setErrorMsg('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-gradient-to-r from-primary-600 to-sky-500 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center mb-3">
            <Mail className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold">Verify Account Ownership</h3>
          <p className="text-sky-100 text-sm mt-1">
            We sent a verification code to <span className="font-semibold text-white">{email}</span>
          </p>
        </div>

        <div className="p-6">
          {isSuccess ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-lg font-bold text-slate-800">Email Successfully Verified!</h4>
              <p className="text-sm text-slate-500 mt-1">
                Your traveler profile is now fully authenticated with verified badge.
              </p>
            </div>
          ) : (
            <div>
              <p className="text-xs text-slate-500 mb-4 text-center">
                Enter the 6-digit confirmation code below to unlock all traveler community features.
              </p>

              <div className="flex justify-center gap-2 mb-4">
                {code.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleInputChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    className="w-11 h-12 text-center text-lg font-bold border-2 rounded-xl border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 focus:outline-none transition-all"
                  />
                ))}
              </div>

              {errorMsg && (
                <p className="text-xs text-red-600 text-center mb-3 font-medium">{errorMsg}</p>
              )}

              <div className="flex items-center justify-between text-xs text-slate-500 mb-6">
                <span>Didn't receive code?</span>
                <button
                  type="button"
                  onClick={handleFillDemoCode}
                  className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  Auto-fill demo code (729415)
                </button>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleVerify}
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-primary-500/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  {isSubmitting ? 'Verifying...' : 'Verify Email'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
