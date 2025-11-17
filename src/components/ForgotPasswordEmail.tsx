import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebase/config';

interface ForgotPasswordEmailProps {
  onBack: () => void;
  onNext: (email: string) => void;
}

export function ForgotPasswordEmail({ onBack, onNext }: ForgotPasswordEmailProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (!email) {
      setError('Please enter your email address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // This sends a REAL password reset email to the user
      await sendPasswordResetEmail(auth, email);
      onNext(email);
    } catch (error: any) {
      console.error('Password reset error:', error);
      setError('Failed to send reset email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8">
      <div className="text-center mb-8">
        <h1 className="text-indigo-600 mb-6">Plotly</h1>
        <h2 className="text-gray-800 tracking-wide">FORGOT PASSWORD</h2>
        <p className="text-gray-600 text-sm mt-2">Enter your email to receive a reset link</p>
      </div>

      <div className="space-y-4 mb-6">
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          className="w-full rounded-xl border-gray-200 bg-gray-50"
          disabled={loading}
        />
        
        {error && (
          <div className="text-red-500 text-sm text-center p-2 bg-red-50 rounded">
            {error}
          </div>
        )}
      </div>

      <Button
        onClick={handleContinue}
        disabled={loading}
        className="w-full bg-teal-400 hover:bg-teal-500 text-white rounded-xl mb-4"
      >
        {loading ? 'Sending...' : 'Send Reset Link'}
      </Button>

      <div className="text-center">
        <button
          onClick={onBack}
          disabled={loading}
          className="text-teal-400 hover:text-teal-500 text-sm"
        >
          Back to Sign In
        </button>
      </div>
    </div>
  );
}