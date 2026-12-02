import React, { useState, useEffect } from 'react';
import { ShieldCheck, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';

interface CaptchaWidgetProps {
  onVerify: (isVerified: boolean) => void;
  isVerified: boolean;
}

export const CaptchaWidget: React.FC<CaptchaWidgetProps> = ({ onVerify, isVerified }) => {
  const [num1, setNum1] = useState(4);
  const [num2, setNum2] = useState(7);
  const [userAnswer, setUserAnswer] = useState('');
  const [showChallenge, setShowChallenge] = useState(false);
  const [error, setError] = useState(false);

  const generateNewChallenge = () => {
    const n1 = Math.floor(Math.random() * 8) + 2;
    const n2 = Math.floor(Math.random() * 8) + 1;
    setNum1(n1);
    setNum2(n2);
    setUserAnswer('');
    setError(false);
  };

  useEffect(() => {
    generateNewChallenge();
  }, []);

  const handleCheck = () => {
    if (parseInt(userAnswer.trim(), 10) === num1 + num2) {
      onVerify(true);
      setError(false);
      setShowChallenge(false);
    } else {
      setError(true);
      onVerify(false);
    }
  };

  if (isVerified) {
    return (
      <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm font-medium">
        <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
        <span>Human verification complete. Secure travel community badge verified.</span>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowChallenge(!showChallenge)}
            className="w-5 h-5 rounded border border-slate-400 bg-white flex items-center justify-center hover:border-primary-500 transition-colors"
          >
            {isVerified && <div className="w-3 h-3 bg-emerald-500 rounded-sm" />}
          </button>
          <span className="text-sm font-medium text-slate-700">I am not a robot (Captcha)</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-slate-400" />
          <span>reCaptcha Pro</span>
        </div>
      </div>

      {showChallenge && !isVerified && (
        <div className="mt-3 pt-3 border-t border-slate-200 bg-white p-3 rounded-lg shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Quick security check:</span>
            <button
              type="button"
              onClick={generateNewChallenge}
              className="flex items-center gap-1 text-primary-600 hover:text-primary-700"
            >
              <RefreshCw className="w-3 h-3" />
              <span>New problem</span>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold bg-slate-100 px-2 py-1 rounded text-slate-800">
              {num1} + {num2} = ?
            </span>
            <input
              type="number"
              placeholder="Answer"
              value={userAnswer}
              onChange={(e) => {
                setUserAnswer(e.target.value);
                setError(false);
              }}
              className="w-24 px-2 py-1 text-sm border rounded border-slate-300 focus:outline-none focus:ring-1 focus:ring-primary-500"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleCheck();
                }
              }}
            />
            <button
              type="button"
              onClick={handleCheck}
              className="px-3 py-1 bg-primary-600 hover:bg-primary-700 text-white rounded text-sm font-medium transition-colors"
            >
              Verify
            </button>
          </div>
          {error && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              Incorrect answer. Try again.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
