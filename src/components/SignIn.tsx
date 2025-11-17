import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';

interface SignInProps {
  onForgotPassword: () => void;
  onCreateAccount: () => void;
  onSignIn: (email: string) => void;
}

export function SignIn({ onForgotPassword, onCreateAccount, onSignIn }: SignInProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    console.log('🔴 SIGN IN CLICKED - Email:', email, 'Password:', password);
    
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('🔄 Calling Firebase auth...');
      await signInWithEmailAndPassword(auth, email, password);
      
      // This should NEVER be reached with wrong credentials
      console.log('❌ THIS SHOULD NOT PRINT FOR WRONG CREDENTIALS');
      
      // Only call onSignIn if Firebase succeeds
      onSignIn(email);
      
    } catch (error: any) {
      console.log('✅ CORRECT: Firebase rejected login');
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8">
      <div className="text-center mb-8">
        <h1 className="text-indigo-600 mb-6">Plotly</h1>
        <h2 className="text-gray-800 tracking-wide">SIGN-IN</h2>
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
        
        {/* THIS WILL NOW SHOW ERRORS */}
        {error && (
          <div className="text-red-500 text-sm text-center p-2 bg-red-50 rounded border border-red-200">
            {error}
          </div>
        )}
      </div>

      <Button
        onClick={handleSignIn}
        disabled={loading}
        className="w-full bg-teal-400 hover:bg-teal-500 text-white rounded-xl mb-4"
      >
        {loading ? 'Signing In...' : 'Sign In'}
      </Button>

      <div className="text-center space-y-2">
        <button
          onClick={onForgotPassword}
          disabled={loading}
          className="block w-full text-teal-400 hover:text-teal-500 text-sm"
        >
          Forgot Password?
        </button>
        <button
          onClick={onCreateAccount}
          disabled={loading}
          className="block w-full text-teal-400 hover:text-teal-500 text-sm"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
