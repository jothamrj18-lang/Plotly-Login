import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface SignUpEmailProps {
  onBack: () => void;
  onNext: (email: string) => void;
}

export function SignUpEmail({ onBack, onNext }: SignUpEmailProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleContinue = () => {
    if (!email) {
      setError('Please enter your email address');
      return;
    }

    // JUST PASS THE EMAIL - DON'T CREATE ACCOUNT HERE!
    onNext(email);
  };

  return (
    <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8">
      <div className="text-center mb-8">
        <h1 className="text-indigo-600 mb-6">Plotly</h1>
        <h2 className="text-gray-800 tracking-wide">SIGN-UP</h2>
        <p className="text-gray-600 text-sm mt-2">Enter your email to get started</p>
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
        />
        
        {error && (
          <div className="text-red-500 text-sm text-center p-2 bg-red-50 rounded">
            {error}
          </div>
        )}
      </div>

      <Button
        onClick={handleContinue}
        className="w-full bg-teal-400 hover:bg-teal-500 text-white rounded-xl mb-4"
      >
        Continue
      </Button>

      <div className="text-center">
        <button
          onClick={onBack}
          className="text-teal-400 hover:text-teal-500 text-sm"
        >
          Back to Sign In
        </button>
      </div>
    </div>
  );
}