import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ChevronLeft } from 'lucide-react';

interface PasswordResetProps {
  onBack: () => void;
  onNext: () => void;
}

export function PasswordReset({ onBack, onNext }: PasswordResetProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleReset = () => {
    if (password && confirmPassword && password === confirmPassword) {
      onNext();
    }
  };

  return (
    <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8">
      <button onClick={onBack} className="mb-4 text-gray-500 hover:text-gray-700">
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div className="text-center mb-8">
        <h1 className="text-indigo-600 text-3xl mb-8">Plotly</h1>
        <h2 className="text-gray-700 mb-6">Password Reset</h2>
      </div>

      <div className="space-y-4">
        <Input
          type="password"
          placeholder="Create password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full"
        />
        <Input
          type="password"
          placeholder="Re-enter password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full"
        />
      </div>

      <div className="mt-6 flex justify-center">
        <Button
          onClick={handleReset}
          className="bg-teal-500 hover:bg-teal-600 text-white px-8"
        >
          RESET PASSWORD
        </Button>
      </div>
    </div>
  );
}