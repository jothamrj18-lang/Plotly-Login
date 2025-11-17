import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import { auth } from '../firebase/config';

interface CreatePasswordProps {
  email: string;
  onBack: () => void;
  onSignUp: (email: string) => void;
}

export function CreatePassword({ email, onBack, onSignUp }: CreatePasswordProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreateAccount = async () => {
    if (!password) {
      setError('Please enter a password');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Create account with REAL password
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Send verification email
      await sendEmailVerification(userCredential.user);
      
      console.log("Account created successfully!", userCredential.user);
      
      // Go directly to dashboard - user is already logged in!
      onSignUp(email);
    } catch (error: any) {
      console.error('FULL ERROR OBJECT:', error);
      console.error('ERROR CODE:', error.code);
      console.error('ERROR MESSAGE:', error.message);
      
      // Show the actual error from Firebase
      setError(`Error: ${error.code} - ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8">
      <div className="text-center mb-8">
        <h1 className="text-indigo-600 mb-6">Plotly</h1>
        <h2 className="text-gray-800 tracking-wide">CREATE PASSWORD</h2>
        <p className="text-gray-600 text-sm mt-2">Create a secure password for your account</p>
      </div>

      <div className="space-y-4 mb-6">
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError('');
          }}
          className="w-full rounded-xl border-gray-200 bg-gray-50"
          disabled={loading}
        />
        <Input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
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
        onClick={handleCreateAccount}
        disabled={loading}
        className="w-full bg-teal-400 hover:bg-teal-500 text-white rounded-xl mb-4">
        {loading ? 'Creating Account...' : 'Create Account'}
      </Button>

      <div className="text-center">
        <button
          onClick={onBack}
          disabled={loading}
          className="text-teal-400 hover:text-teal-500 text-sm">
          Back
        </button>
      </div>
    </div>
  );
}