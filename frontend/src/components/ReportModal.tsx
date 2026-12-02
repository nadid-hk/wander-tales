import React, { useState } from 'react';
import { AlertTriangle, ShieldAlert, X, CheckCircle2 } from 'lucide-react';
import { CaptchaWidget } from './CaptchaWidget';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetType: 'post' | 'user';
  targetTitle: string;
  targetId: string;
  onSubmitReport: (report: {
    targetType: 'post' | 'user';
    targetId: string;
    targetTitle: string;
    reason: 'Harmful Content' | 'Misleading Information' | 'Inappropriate' | 'Abusive Account' | 'Spam/Scam';
    details: string;
  }) => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  isOpen,
  onClose,
  targetType,
  targetTitle,
  targetId,
  onSubmitReport
}) => {
  const [reason, setReason] = useState<
    'Harmful Content' | 'Misleading Information' | 'Inappropriate' | 'Abusive Account' | 'Spam/Scam'
  >(targetType === 'user' ? 'Abusive Account' : 'Harmful Content');
  const [details, setDetails] = useState('');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim()) {
      setErrorMsg('Please describe the issue in detail for our moderation team.');
      return;
    }
    if (!isCaptchaVerified) {
      setErrorMsg('Please complete the security captcha before submitting.');
      return;
    }

    onSubmitReport({
      targetType,
      targetId,
      targetTitle,
      reason,
      details
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-gradient-to-r from-red-600 to-rose-500 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center mb-3">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold">
            {targetType === 'post' ? 'Report Travel Post' : 'Report Abusive User'}
          </h3>
          <p className="text-rose-100 text-sm mt-1 line-clamp-1">
            Target: <span className="font-semibold text-white">{targetTitle}</span>
          </p>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-lg font-bold text-slate-800">Report Submitted to Moderation</h4>
              <p className="text-sm text-slate-500 mt-1">
                Thank you for keeping Wandertales safe. Our Django moderation team will review this report promptly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Reason for reporting:
                </label>
                <select
                  value={reason}
                  onChange={(e) =>
                    setReason(e.target.value as typeof reason)
                  }
                  className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm bg-slate-50 focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-none"
                >
                  {targetType === 'post' ? (
                    <>
                      <option value="Harmful Content">Harmful Content (Danger / Illegal advice)</option>
                      <option value="Misleading Information">Misleading Information (False location / Scam)</option>
                      <option value="Inappropriate">Inappropriate / Offensive photos or text</option>
                      <option value="Spam/Scam">Spam / Commercial promotion</option>
                    </>
                  ) : (
                    <>
                      <option value="Abusive Account">Abusive Account (Harassment / Hate speech)</option>
                      <option value="Spam/Scam">Spam / Fake profile / Fake guide</option>
                      <option value="Harmful Content">Harmful Behavior</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Detailed Explanation:
                </label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => {
                    setDetails(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="Provide specific details about why this violates community travel safety guidelines..."
                  className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              {/* Human Captcha */}
              <div>
                <CaptchaWidget isVerified={isCaptchaVerified} onVerify={setIsCaptchaVerified} />
              </div>

              {errorMsg && (
                <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-rose-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <AlertTriangle className="w-4 h-4" />
                  Submit Report
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
