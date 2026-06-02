import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Eye,
  EyeOff,
  CheckCircle2,
  Circle,
  ShieldCheck,
  Lock,
  ArrowLeft,
  CheckCircle
} from 'lucide-react';
import { Input } from './Input';
import { Button } from './Button';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const PASSWORD_REQUIREMENTS = [
  { id: 'minLength', label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
  { id: 'uppercase', label: 'One uppercase letter', test: (p: string) => /[A-Z]/.test(p) },
  { id: 'lowercase', label: 'One lowercase letter', test: (p: string) => /[a-z]/.test(p) },
  { id: 'number', label: 'One number', test: (p: string) => /[0-9]/.test(p) },
  { id: 'special', label: 'One special character', test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

const getStrength = (password: string) => {
  if (!password) return 0;
  const requirementsMet = PASSWORD_REQUIREMENTS.filter(req => req.test(password)).length;
  return requirementsMet;
};

const STRENGTH_COLORS = [
  'bg-slate-200', // Empty
  'bg-error',    // Very Weak (1)
  'bg-error',    // Weak (2)
  'bg-warning',  // Fair (3)
  'bg-success/60', // Good (4)
  'bg-success',  // Strong (5)
];

const STRENGTH_LABELS = [
  '',
  'Very Weak',
  'Weak',
  'Fair',
  'Good',
  'Strong',
];

export const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const strength = getStrength(password);
  const isPasswordValid = strength === 5;
  const passwordsMatch = password === confirmPassword && password.length > 0;
  const canSubmit = isPasswordValid && passwordsMatch;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (Math.random() > 0.1) {
      setIsSubmitted(true);
    } else {
      setError('Something went wrong. Please try again or contact support.');
    }
    setIsLoading(false);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md mx-auto bg-white p-8 rounded-2xl shadow-soft text-center space-y-6"
      >
        <div className="flex justify-center">
          <div className="h-20 w-20 bg-success/10 rounded-full flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-success" />
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-slate-900">Password Reset Successful</h1>
          <p className="text-slate-500">Your password has been updated securely. You can now sign in with your new credentials.</p>
        </div>
        <Button className="w-full" onClick={() => window.location.reload()}>
          Back to Sign In
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex flex-col items-center mb-8">
        <div className="h-12 w-12 bg-primary rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
          <Lock className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight text-center">Reset Your Password</h1>
        <p className="text-slate-500 text-center mt-2 px-4">
          Enter a strong password to protect your account and secure your shopping experience.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-2xl shadow-soft border border-slate-100"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-3 rounded-lg bg-error/10 border border-error/20 text-error text-sm font-medium flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-error" />
              {error}
            </motion.div>
          )}

          <div className="space-y-4">
            <Input
              label="New Password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-1 hover:text-slate-600 transition-colors outline-none"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center px-1">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Password Strength
              </span>
              <span className={cn(
                "text-xs font-bold uppercase",
                strength === 5 ? "text-success" :
                strength >= 3 ? "text-warning" : "text-error"
              )}>
                {STRENGTH_LABELS[strength]}
              </span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex gap-1">
              {STRENGTH_COLORS.slice(1).map((color, i) => (
                <motion.div
                  key={i}
                  initial={{ width: 0 }}
                  animate={{ width: strength > i ? '20%' : '0%' }}
                  className={cn("h-full transition-colors duration-300", color)}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
            {PASSWORD_REQUIREMENTS.map((req) => (
              <div key={req.id} className="flex items-center gap-3 text-sm transition-all duration-200">
                {req.test(password) ? (
                  <CheckCircle2 className="h-4 w-4 text-success" />
                ) : (
                  <Circle className="h-4 w-4 text-slate-300" />
                )}
                <span className={cn(
                  "transition-colors",
                  req.test(password) ? "text-slate-600 font-medium" : "text-slate-400"
                )}>
                  {req.label}
                </span>
              </div>
            ))}
          </div>

          <Input
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={password && confirmPassword && password !== confirmPassword ? "Passwords do not match" : undefined}
            rightElement={
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="p-1 hover:text-slate-600 transition-colors outline-none"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
          />

          <Button
            type="submit"
            className="w-full h-12 text-base"
            isLoading={isLoading}
            disabled={!canSubmit}
          >
            Reset Password
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <button
            onClick={() => window.history.back()}
            className="text-sm text-slate-500 hover:text-primary flex items-center justify-center gap-2 mx-auto transition-colors"
          >
            <ArrowLeft size={14} />
            Return to Sign In
          </button>
        </div>
      </motion.div>

      <div className="mt-8 p-4 rounded-2xl bg-blue-50/50 border border-blue-100 flex items-start gap-4">
        <div className="h-10 w-10 rounded-full bg-white border border-blue-100 flex items-center justify-center shrink-0 shadow-sm">
          <ShieldCheck className="h-5 w-5 text-primary" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-slate-800">Secure Account Protection</p>
          <p className="text-xs text-slate-500 leading-relaxed">
            We use industry-standard encryption to keep your password safe. You'll receive a confirmation email once your password is changed.
          </p>
        </div>
      </div>
    </div>
  );
};
